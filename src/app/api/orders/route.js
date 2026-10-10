import clientPromise from "@/lib/mongodb";
import { verifyCustomer } from "@/lib/userAuth";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

// POST - Create a new order
export async function POST(request) {
    try {
        // 1. Verify logged-in customer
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

        const body = await request.json();
        const { items, deliveryInfo, paymentMethod } = body;

        // 2. Validate items
        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Order must contain at least one food item",
                },
                { status: 400 }
            );
        }

        // 3. Validate deliveryInfo
        if (
            !deliveryInfo ||
            !deliveryInfo.fullName ||
            !deliveryInfo.phoneNumber ||
            !deliveryInfo.address
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Full name, phone number, and delivery address are required",
                },
                { status: 400 }
            );
        }

        // 4. Validate paymentMethod (Only COD or UPI allowed)
        const normalizedPayment = (paymentMethod || "").toUpperCase();
        if (normalizedPayment !== "COD" && normalizedPayment !== "UPI") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid payment method. Allowed methods: 'COD' or 'UPI'",
                },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const foods = db.collection("foods");
        const orders = db.collection("orders");

        // 5. Calculate totals using TRUSTED DATABASE PRICES
        let subtotal = 0;
        const processedItems = [];

        for (const item of items) {
            const { foodId, quantity } = item;

            if (!foodId || !ObjectId.isValid(foodId)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: `Invalid food ID: ${foodId}`,
                    },
                    { status: 400 }
                );
            }

            const itemQty = Number(quantity);
            if (!Number.isInteger(itemQty) || itemQty <= 0) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Item quantity must be a positive integer",
                    },
                    { status: 400 }
                );
            }

            // Fetch real item from database
            const foodDoc = await foods.findOne({ _id: new ObjectId(foodId) });
            if (!foodDoc) {
                return NextResponse.json(
                    {
                        success: false,
                        message: `Food item not found with ID: ${foodId}`,
                    },
                    { status: 404 }
                );
            }

            if (foodDoc.isAvailable === false) {
                return NextResponse.json(
                    {
                        success: false,
                        message: `"${foodDoc.name}" is currently unavailable`,
                    },
                    { status: 400 }
                );
            }

            // Trust ONLY database price
            const trustedPrice = Number(foodDoc.price);
            const itemTotal = trustedPrice * itemQty;
            subtotal += itemTotal;

            processedItems.push({
                foodId: foodDoc._id,
                name: foodDoc.name,
                price: trustedPrice,
                quantity: itemQty,
                image: foodDoc.image || "",
                itemTotal,
            });
        }

        const deliveryFee = 40;
        const total = subtotal + deliveryFee;

        // 6. Generate readable order ID (e.g. SAV-839210)
        const orderCode = `SAV-${Math.floor(100000 + Math.random() * 900000)}`;
        const now = new Date();

        const initialTimeline = [
            {
                status: "Ordered",
                timestamp: now,
                actor: "customer",
                actorId: auth.user.userId,
            },
        ];

        const newOrder = {
            orderId: orderCode,
            userId: new ObjectId(auth.user.userId),
            customerName: deliveryInfo.fullName.trim(),
            customerEmail: auth.user.email,
            customerPhone: deliveryInfo.phoneNumber.trim(),
            deliveryAddress: deliveryInfo.address.trim(),
            pincode: deliveryInfo.pincode ? deliveryInfo.pincode.trim() : "",
            items: processedItems,
            subtotal,
            deliveryFee,
            total,
            paymentMethod: normalizedPayment,
            paymentStatus: "Pending", // Payment status separate from order status
            orderStatus: "Ordered",   // Initial order status
            timeline: initialTimeline,
            createdAt: now,
            updatedAt: now,
        };

        const result = await orders.insertOne(newOrder);

        return NextResponse.json(
            {
                success: true,
                message: "Order created successfully",
                order: {
                    id: result.insertedId,
                    orderId: newOrder.orderId,
                    subtotal: newOrder.subtotal,
                    deliveryFee: newOrder.deliveryFee,
                    total: newOrder.total,
                    paymentMethod: newOrder.paymentMethod,
                    paymentStatus: newOrder.paymentStatus,
                    orderStatus: newOrder.orderStatus,
                    timeline: newOrder.timeline,
                    items: newOrder.items,
                    deliveryAddress: newOrder.deliveryAddress,
                    createdAt: newOrder.createdAt,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Create order error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
