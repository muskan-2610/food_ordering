import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(request) {
    try {
        const body = await request.json();

        const { name, email, password } = body;

        // Check required fields
        if (!name || !email || !password) {
            return Response.json(
                {
                    success: false,
                    message: "Name, email and password are required",
                },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const users = db.collection("users");

        // Check if email already exists
        const existingUser = await users.findOne({ email });

        if (existingUser) {
            return Response.json(
                {
                    success: false,
                    message: "User already exists",
                },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = {
            name,
            email,
            password: hashedPassword,
            createdAt: new Date(),
        };

        const result = await users.insertOne(newUser);

        return Response.json(
            {
                success: true,
                message: "User registered successfully",
                userId: result.insertedId,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Signup error:", error);

        return Response.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}