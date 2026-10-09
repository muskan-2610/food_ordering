import clientPromise from "@/lib/mongodb";
import { verifyCustomer } from "@/lib/userAuth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

// GET - Retrieve all orders for the currently logged-in customer
export async function GET(request) {
    try {
        // 1. Authenticate customer via JWT session (cookie or header)
        const auth = await verifyCustomer(request);
        if (!auth.authenticated) {
            return NextResponse.json(
                {
                    success: false,
                    message: auth.message,
                },
                { status: auth.status }
            );
        }

        // 2. Validate customer user ID from verified token payload
        if (!auth.user?.userId || !ObjectId.isValid(auth.user.userId)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid customer session",
                },
                { status: 401 }
            );
        }

        // 3. Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const orders = db.collection("orders");

        // 4. Query orders belonging exclusively to this customer, sorted newest first
        const customerOrders = await orders
            .find({ userId: new ObjectId(auth.user.userId) })
            .sort({ createdAt: -1 })
            .toArray();

        // 5. Return consistent JSON response (empty array with count: 0 if no orders)
        return NextResponse.json(
            {
                success: true,
                count: customerOrders.length,
                orders: customerOrders,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get customer orders error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
