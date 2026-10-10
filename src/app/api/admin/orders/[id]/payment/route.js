import clientPromise from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/adminAuth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

// PATCH /api/admin/orders/[id]/payment
// Explicit, authorized cash-collection confirmation for COD orders.
export async function PATCH(request, { params }) {
    try {
        const { id } = await params;
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid order ID format" },
                { status: 400 }
            );
        }

        // 1. Admin authorization check
        const auth = await verifyAdmin(request);
        if (!auth.authenticated) {
            return NextResponse.json(
                { success: false, message: auth.message },
                { status: auth.status }
            );
        }

        // 2. Parse body if provided (supports { paymentStatus: "Paid" } or direct confirmation)
        let body = {};
        try {
            body = await request.json();
        } catch {
            // Body is optional when triggering confirmation action
        }

        const requestedStatus = body.paymentStatus || body.status || "Paid";
        if (requestedStatus !== "Paid") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid paymentStatus. Only 'Paid' can be confirmed through cash collection.",
                },
                { status: 400 }
            );
        }

        // 3. Connect to DB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const orders = db.collection("orders");

        const order = await orders.findOne({ _id: new ObjectId(id) });
        if (!order) {
            return NextResponse.json(
                { success: false, message: "Order not found" },
                { status: 404 }
            );
        }

        // 4. Validate paymentMethod - COD only
        if (order.paymentMethod !== "COD") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Cash collection confirmation is only valid for COD orders. UPI payments require gateway verification.",
                },
                { status: 400 }
            );
        }

        // 5. Validate orderStatus - cannot collect payment on cancelled orders
        if (order.orderStatus === "Cancelled") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Cannot collect payment for a cancelled order",
                },
                { status: 409 }
            );
        }

        // 6. Duplicate check - already Paid
        if (order.paymentStatus === "Paid") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Payment is already marked as Paid",
                },
                { status: 409 }
            );
        }

        // 7. Atomic update
        const now = new Date();
        const result = await orders.findOneAndUpdate(
            {
                _id: new ObjectId(id),
                paymentStatus: { $ne: "Paid" },
                orderStatus: { $ne: "Cancelled" },
            },
            {
                $set: {
                    paymentStatus: "Paid",
                    paidAt: now,
                    updatedAt: now,
                },
            },
            { returnDocument: "after" }
        );

        if (!result) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Payment status could not be updated. Order state may have changed concurrently.",
                },
                { status: 409 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Cash payment confirmed successfully",
                order: {
                    id: result._id,
                    orderId: result.orderId,
                    paymentMethod: result.paymentMethod,
                    paymentStatus: result.paymentStatus,
                    paidAt: result.paidAt,
                    updatedAt: result.updatedAt,
                },
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Confirm payment error:", error);
        return NextResponse.json(
            { success: false, message: "Something went wrong" },
            { status: 500 }
        );
    }
}
