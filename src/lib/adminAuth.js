import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function verifyAdmin(request) {
    try {
        let token = null;

        // 1. Check Authorization header if request is provided
        if (request) {
            const authHeader = request.headers.get("authorization");
            if (authHeader && authHeader.startsWith("Bearer ")) {
                token = authHeader.split(" ")[1];
            }
        }

        // 2. If token not in header, check admin_token cookie
        if (!token) {
            const cookieStore = await cookies();
            token = cookieStore.get("admin_token")?.value;
        }

        if (!token) {
            return {
                authenticated: false,
                message: "Admin authentication required",
                status: 401,
            };
        }

        // Verify JWT token
        const { payload } = await jwtVerify(token, secret);

        if (payload.role !== "admin") {
            return {
                authenticated: false,
                message: "Forbidden: Admin privileges required",
                status: 403,
            };
        }

        return {
            authenticated: true,
            admin: payload,
        };
    } catch (error) {
        return {
            authenticated: false,
            message: "Invalid or expired admin session",
            status: 401,
        };
    }
}
