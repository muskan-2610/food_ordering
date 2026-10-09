import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function verifyCustomer(request) {
    try {
        let token = null;

        // 1. Check Authorization header
        if (request) {
            const authHeader = request.headers.get("authorization");
            if (authHeader && authHeader.startsWith("Bearer ")) {
                token = authHeader.split(" ")[1];
            }
        }

        // 2. Check auth_token cookie
        if (!token) {
            const cookieStore = await cookies();
            token = cookieStore.get("auth_token")?.value;
        }

        if (!token) {
            return {
                authenticated: false,
                message: "Please login to continue",
                status: 401,
            };
        }

        // Verify JWT
        const { payload } = await jwtVerify(token, secret);

        return {
            authenticated: true,
            user: payload,
        };
    } catch (error) {
        return {
            authenticated: false,
            message: "Invalid or expired session. Please login again.",
            status: 401,
        };
    }
}
