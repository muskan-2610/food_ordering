import clientPromise from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";

// All valid orderStatus values used across the project
const VALID_STATUSES = ["Ordered", "Processing", "On Delivery", "Delivered", "Cancelled"];

// GET /api/admin/orders
// Returns all orders (newest first). Supports optional ?status= filter.
export async function GET(request) {
    try {
        // Step 1: Admin-only authentication
        const auth = await verifyAdmin(request);
        if (!auth.authenticated) {
            return NextResponse.json(
                { success: false, message: auth.message },
                { status: auth.status }
            );
        }

        // Step 2: Parse optional status filter from query string
        const { searchParams } = new URL(request.url);
        const statusFilter = searchParams.get("status");

        if (statusFilter !== null) {
            // Validate the supplied filter value
            if (!VALID_STATUSES.includes(statusFilter)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: `Invalid status filter. Allowed values: ${VALID_STATUSES.join(", ")}`,
                    },
                    { status: 400 }
                );
            }
        }

        // Step 3: Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const orders = db.collection("orders");

        // Step 4: Build query -- filter by status when provided
        const query = statusFilter ? { orderStatus: statusFilter } : {};

        // Step 5: Fetch, sort newest first
        const allOrders = await orders
            .find(query)
            .sort({ createdAt: -1 })
            .toArray();

        // Step 6: Return consistent response
        return NextResponse.json(
            {
                success: true,
                count: allOrders.length,
                orders: allOrders,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Admin get all orders error:", error);

        return NextResponse.json(
            { success: false, message: "Something went wrong" },
            { status: 500 }
        );
    }
}
