import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { NextResponse } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Check required fields
        if (!email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email and password are required",
                },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db("food_ordering");
        const admins = db.collection("admins");

        // Seed initial default super admin if collection is empty
        const adminCount = await admins.countDocuments();
        if (adminCount === 0) {
            const defaultHashedPassword = await bcrypt.hash("Admin@123", 10);
            await admins.insertOne({
                name: "Super Admin",
                email: "admin@savore.com",
                password: defaultHashedPassword,
                role: "admin",
                status: "Active",
                createdAt: new Date(),
            });
        }

        // Find admin by email
        const admin = await admins.findOne({
            email: email.toLowerCase().trim(),
        });

        if (!admin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid admin email or password",
                },
                { status: 401 }
            );
        }

        // Check password
        const isPasswordCorrect = await bcrypt.compare(password, admin.password);

        if (!isPasswordCorrect) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid admin email or password",
                },
                { status: 401 }
            );
        }

        // Check if admin is active
        if (admin.status && admin.status.toLowerCase() !== "active") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Admin account is inactive. Please contact Super Admin.",
                },
                { status: 403 }
            );
        }

        // Create JWT token for admin
        const token = await new SignJWT({
            adminId: admin._id.toString(),
            email: admin.email,
            name: admin.name,
            role: admin.role || "admin",
        })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("7d")
            .sign(secret);

        const response = NextResponse.json(
            {
                success: true,
                message: "Admin login successful",
                token,
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: admin.role || "admin",
                },
            },
            { status: 200 }
        );

        // Set secure HTTP-only admin cookie
        response.cookies.set("admin_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
        });

        return response;
    } catch (error) {
        console.error("Admin login error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
