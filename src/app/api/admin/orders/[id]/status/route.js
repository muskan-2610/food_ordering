import clientPromise from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/adminAuth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

const VALID_STATUSES = ["Ordered", "Processing", "On Delivery", "Delivered", "Cancelled"];
const TERMINAL_STATUSES = ["Delivered", "Cancelled"];

// PATCH /api/admin/orders/[id]/status
export async function PATCH(request, { params }) {
    try {
        const { id } = await params;
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json({ success: false, message: "Invalid order ID format" }, { status: 400 });
        }
        const auth = await verifyAdmin(request);
        if (!auth.authenticated) {
            return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
        }
        let body;
        try { body = await request.json(); } catch {
            return NextResponse.json({ success: false, message: "Request body must be valid JSON" }, { status: 400 });
        }
        const { status: newStatus } = body;
        if (!newStatus) {
            return NextResponse.json({ success: false, message: "status field is required in request body" }, { status: 400 });
        }
        if (!VALID_STATUSES.includes(newStatus)) {
            return NextResponse.json({ success: false, message: "Invalid status. Allowed values: " + VALID_STATUSES.join(", ") }, { status: 400 });
        }
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const orders = db.collection("orders");
        const order = await orders.findOne({ _id: new ObjectId(id) });
        if (!order) {
            return NextResponse.json({ success: false, message: "Order not found" }, { status: 404 });
        }
        if (TERMINAL_STATUSES.includes(order.orderStatus)) {
            const reason = order.orderStatus === "Cancelled"
                ? "This order was cancelled and cannot be changed"
                : "Delivered orders cannot be changed";
            return NextResponse.json({ success: false, message: reason }, { status: 409 });
        }
        if (order.orderStatus === newStatus) {
            return NextResponse.json({ success: false, message: "Order is already in status " + newStatus }, { status: 409 });
        }
        const now = new Date();
        const setFields = { orderStatus: newStatus, updatedAt: now };
        if (newStatus === "Delivered") setFields.deliveredAt = now;
        const result = await orders.findOneAndUpdate(
            { _id: new ObjectId(id), orderStatus: { $nin: TERMINAL_STATUSES } },
            { $set: setFields },
            { returnDocument: "after" }
        );
        if (!result) {
            return NextResponse.json({ success: false, message: "Order status could not be updated. It may have changed concurrently." }, { status: 409 });
        }
        const responseOrder = { id: result._id, orderId: result.orderId, orderStatus: result.orderStatus, updatedAt: result.updatedAt };
        if (result.deliveredAt) responseOrder.deliveredAt = result.deliveredAt;
        return NextResponse.json({ success: true, message: "Order status updated to " + newStatus, order: responseOrder }, { status: 200 });
    } catch (error) {
        console.error("Admin update order status error:", error);
        return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 });
    }
}
