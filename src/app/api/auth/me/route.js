import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function GET() {
    try {
        // Get cookies
        const cookieStore = await cookies();

        const token = cookieStore.get("auth_token")?.value;

        // Check token
        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Not authenticated",
                },
                { status: 401 }
            );
        }

        // Verify JWT
        const { payload } = await jwtVerify(token, secret);

        return NextResponse.json(
            {
                success: true,
                user: {
                    id: payload.userId,
                    name: payload.name,
                    email: payload.email,
                },
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Auth verification error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Invalid or expired session",
            },
            { status: 401 }
        );
    }
}