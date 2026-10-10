import clientPromise from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/adminAuth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

const VALID_STATUSES = ["Ordered", "Processing", "On Delivery", "Delivered", "Cancelled"];
const TERMINAL_STATUSES = ["Delivered", "Cancelled"];

// Forward-only progression for non-terminal statuses.
// "Cancelled" is a valid side-exit from any non-terminal state and is excluded
// from this list intentionally -- it is always reachable (by an admin) as long
// as the order is not already in a terminal state.
const STATUS_PROGRESSION = ["Ordered", "Processing", "On Delivery", "Delivered"];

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
        // Forward-only progression guard.
        // "Cancelled" is always a valid destination from any non-terminal state,
        // so we skip the direction check for it. For every other target status,
        // the new position in STATUS_PROGRESSION must be strictly ahead of the
        // current position (index must increase).
        if (newStatus !== "Cancelled") {
            const currentIdx = STATUS_PROGRESSION.indexOf(order.orderStatus);
            const newIdx = STATUS_PROGRESSION.indexOf(newStatus);
            if (currentIdx !== -1 && newIdx !== -1 && newIdx <= currentIdx) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Cannot move order backward from \"" + order.orderStatus + "\" to \"" + newStatus + "\"",
                    },
                    { status: 409 }
                );
            }
        }
        const now = new Date();

        const setFields = { orderStatus: newStatus, updatedAt: now };
        if (newStatus === "Delivered") setFields.deliveredAt = now;
        if (newStatus === "Cancelled") {
            if (!order.cancelledAt) setFields.cancelledAt = now;
            // On cancellation of an unpaid order, reconcile pending payment without overwriting confirmed payment
            if (order.paymentStatus === "Pending") setFields.paymentStatus = "Cancelled";
        }

        const timelineEvent = {
            status: newStatus,
            timestamp: now,
            actor: "admin",
            actorId: auth.admin.adminId || auth.admin.email || "admin",
        };

        const result = await orders.findOneAndUpdate(
            { _id: new ObjectId(id), orderStatus: { $nin: TERMINAL_STATUSES } },
            {
                $set: setFields,
                $push: { timeline: timelineEvent },
            },
            { returnDocument: "after" }
        );
        if (!result) {
            return NextResponse.json({ success: false, message: "Order status could not be updated. It may have changed concurrently." }, { status: 409 });
        }
        const responseOrder = {
            id: result._id,
            orderId: result.orderId,
            orderStatus: result.orderStatus,
            paymentStatus: result.paymentStatus,
            updatedAt: result.updatedAt,
            timeline: result.timeline,
        };
        if (result.deliveredAt) responseOrder.deliveredAt = result.deliveredAt;
        if (result.cancelledAt) responseOrder.cancelledAt = result.cancelledAt;
        if (result.paidAt) responseOrder.paidAt = result.paidAt;
        return NextResponse.json({ success: true, message: "Order status updated to " + newStatus, order: responseOrder }, { status: 200 });
    } catch (error) {
        console.error("Admin update order status error:", error);
        return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 });
    }
}
