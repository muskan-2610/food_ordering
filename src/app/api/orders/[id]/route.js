import clientPromise from "@/lib/mongodb";
import { verifyCustomer } from "@/lib/userAuth";
import { verifyAdmin } from "@/lib/adminAuth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

// GET /api/orders/[id] -- Retrieve a single order by its MongoDB _id
export async function GET(request, { params }) {
    try {
        const { id } = await params;

        // Step 1: Validate the route parameter is a well-formed ObjectId
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid order ID format",
                },
                { status: 400 }
            );
        }

        // Step 2: Authentication -- try admin first, then customer
        //
        // Admin check uses the admin_token cookie (or Authorization header).
        // Customer check uses the auth_token cookie (or Authorization header).
        // Both helpers verify the JWT with the same secret; only adminAuth also
        // enforces role === "admin" inside the token, so a customer token cannot
        // accidentally pass the admin check.

        const adminAuth = await verifyAdmin(request);
        const isAdmin = adminAuth.authenticated;

        let customerAuth = null;
        if (!isAdmin) {
            customerAuth = await verifyCustomer(request);
        }

        // If neither auth succeeds, return 401
        if (!isAdmin && !customerAuth?.authenticated) {
            const message =
                customerAuth?.message ||
                adminAuth?.message ||
                "Authentication required";
            const status = customerAuth?.status || adminAuth?.status || 401;

            return NextResponse.json(
                { success: false, message },
                { status }
            );
        }

        // Step 3: Connect to MongoDB and fetch the order
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const orders = db.collection("orders");

        const order = await orders.findOne({ _id: new ObjectId(id) });

        // Step 4: Handle order-not-found
        if (!order) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Order not found",
                },
                { status: 404 }
            );
        }

        // Step 5: Authorization -- admins see any order; customers only theirs
        if (!isAdmin) {
            // Validate that the JWT actually carries a usable userId
            if (
                !customerAuth.user?.userId ||
                !ObjectId.isValid(customerAuth.user.userId)
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid customer session",
                    },
                    { status: 401 }
                );
            }

            // Compare order owner (ObjectId) with the authenticated customer id
            const tokenUserId = new ObjectId(customerAuth.user.userId);
            if (!order.userId.equals(tokenUserId)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "You are not authorized to view this order",
                    },
                    { status: 403 }
                );
            }
        }

        // Step 6: Construct backward-compatible timeline and sanitize response
        function getOrderTimeline(orderDoc, isUserAdmin) {
            let list = [];
            if (Array.isArray(orderDoc.timeline) && orderDoc.timeline.length > 0) {
                list = [...orderDoc.timeline];
                const hasOrdered = list.some((e) => e.status === "Ordered");
                if (!hasOrdered && orderDoc.createdAt) {
                    list.unshift({
                        status: "Ordered",
                        timestamp: orderDoc.createdAt,
                        actor: "customer",
                        inferred: true,
                    });
                }
            } else {
                // Pure legacy order fallback without inventing intermediate events
                if (orderDoc.createdAt) {
                    list.push({
                        status: "Ordered",
                        timestamp: orderDoc.createdAt,
                        actor: "customer",
                        inferred: true,
                    });
                }
                if (orderDoc.orderStatus === "Cancelled" && orderDoc.cancelledAt) {
                    list.push({
                        status: "Cancelled",
                        timestamp: orderDoc.cancelledAt,
                        actor: "unknown",
                        inferred: true,
                    });
                } else if (orderDoc.orderStatus === "Delivered" && orderDoc.deliveredAt) {
                    list.push({
                        status: "Delivered",
                        timestamp: orderDoc.deliveredAt,
                        actor: "admin",
                        inferred: true,
                    });
                } else if (
                    orderDoc.orderStatus &&
                    orderDoc.orderStatus !== "Ordered" &&
                    orderDoc.updatedAt
                ) {
                    list.push({
                        status: orderDoc.orderStatus,
                        timestamp: orderDoc.updatedAt,
                        actor: "unknown",
                        inferred: true,
                    });
                }
            }

            // Expose timeline safely: customers only see status/timestamp and actor type
            return list.map((event) => {
                if (!isUserAdmin && event.actor === "admin") {
                    const { actorId, actorEmail, ...rest } = event;
                    return rest;
                }
                return event;
            });
        }

        const safeOrder = {
            ...order,
            timeline: getOrderTimeline(order, isAdmin),
        };

        return NextResponse.json(
            {
                success: true,
                order: safeOrder,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get single order error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}

// PATCH /api/orders/[id] -- Customer cancels their own order
//
// Rules:
//   - Customer must be authenticated (JWT via Bearer header or auth_token cookie).
//   - Customer can only cancel THEIR OWN order (ownership enforced).
//   - Only orders with status "Ordered" or "Processing" can be cancelled.
//   - Orders that are already "Delivered" or "Cancelled" are rejected.
//   - Uses an atomic findOneAndUpdate status-guard to prevent race conditions.
export async function PATCH(request, { params }) {
    try {
        const { id } = await params;

        // Step 1: Validate the route parameter is a well-formed ObjectId
        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid order ID format",
                },
                { status: 400 }
            );
        }

        // Step 2: Customer authentication only (admins use the admin panel)
        const customerAuth = await verifyCustomer(request);
        if (!customerAuth.authenticated) {
            return NextResponse.json(
                {
                    success: false,
                    message: customerAuth.message,
                },
                { status: customerAuth.status }
            );
        }

        // Step 3: Validate the JWT carries a usable userId
        if (
            !customerAuth.user?.userId ||
            !ObjectId.isValid(customerAuth.user.userId)
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid customer session",
                },
                { status: 401 }
            );
        }

        // Step 4: Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const orders = db.collection("orders");

        // Step 5: Fetch the order first to give precise error messages
        const order = await orders.findOne({ _id: new ObjectId(id) });

        if (!order) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Order not found",
                },
                { status: 404 }
            );
        }

        // Step 6: Ownership check -- customer can only cancel their own orders
        const tokenUserId = new ObjectId(customerAuth.user.userId);
        if (!order.userId.equals(tokenUserId)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "You are not authorized to cancel this order",
                },
                { status: 403 }
            );
        }

        // Step 7: Status guard -- block non-cancellable states
        const nonCancellableStatuses = ["Delivered", "Cancelled"];
        if (nonCancellableStatuses.includes(order.orderStatus)) {
            const reason =
                order.orderStatus === "Cancelled"
                    ? "This order has already been cancelled"
                    : "Delivered orders cannot be cancelled";

            return NextResponse.json(
                {
                    success: false,
                    message: reason,
                },
                { status: 400 }
            );
        }

        // Step 8: Atomic update -- the status filter in the query ensures that
        //         even if the status changed between Step 5 and now (race
        //         condition), the update will only succeed when the order is
        //         still in a cancellable state.
        const cancellableStatuses = ["Ordered", "Processing"];
        const now = new Date();

        const timelineEvent = {
            status: "Cancelled",
            timestamp: now,
            actor: "customer",
            actorId: tokenUserId.toString(),
        };

        const setFields = {
            orderStatus: "Cancelled",
            cancelledAt: now,
            updatedAt: now,
        };
        // On cancellation of an unpaid order, reconcile pending payment without overwriting confirmed payment
        if (order.paymentStatus === "Pending") {
            setFields.paymentStatus = "Cancelled";
        }

        const result = await orders.findOneAndUpdate(
            {
                _id: new ObjectId(id),
                userId: tokenUserId,
                orderStatus: { $in: cancellableStatuses },
            },
            {
                $set: setFields,
                $push: {
                    timeline: timelineEvent,
                },
            },
            { returnDocument: "after" }
        );

        // If result is null the race-condition guard fired
        if (!result) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "Order could not be cancelled. It may have already been updated.",
                },
                { status: 409 }
            );
        }

        // Step 9: Return the updated order
        return NextResponse.json(
            {
                success: true,
                message: "Order cancelled successfully",
                order: {
                    id: result._id,
                    orderId: result.orderId,
                    orderStatus: result.orderStatus,
                    paymentStatus: result.paymentStatus,
                    cancelledAt: result.cancelledAt,
                    updatedAt: result.updatedAt,
                    timeline: result.timeline,
                },
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Cancel order error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}