import { verifyAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";

export async function GET(request) {
    const auth = await verifyAdmin(request);

    if (!auth.authenticated) {
        return NextResponse.json(
            {
                success: false,
                message: auth.message,
            },
            { status: auth.status }
        );
    }

    return NextResponse.json(
        {
            success: true,
            admin: {
                id: auth.admin.adminId,
                name: auth.admin.name,
                email: auth.admin.email,
                role: auth.admin.role,
            },
        },
        { status: 200 }
    );
}
