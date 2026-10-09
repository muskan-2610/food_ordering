import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";

// GET - Get single food by ID
export async function GET(request, { params }) {
    try {
        const { id } = await params;

        // Check if ID is valid MongoDB ObjectId
        if (!ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid food ID",
                },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const foods = db.collection("foods");

        // Find food by ID
        const food = await foods.findOne({
            _id: new ObjectId(id),
        });

        // Food not found
        if (!food) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Food not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                food,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get single food error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}


// PUT - Update single food
export async function PUT(request, { params }) {
    try {
        // Verify Admin Authorization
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

        const { id } = await params;

        // Check if food ID is valid
        if (!ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid food ID",
                },
                { status: 400 }
            );
        }

        // Get data from request body
        const body = await request.json();

        const {
            name,
            description,
            price,
            categoryId,
            image,
            isAvailable,
        } = body;

        // Check required fields
        if (!name || price === undefined || price === null || !categoryId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Name, price and categoryId are required",
                },
                { status: 400 }
            );
        }

        // Validate price is a positive number
        if (isNaN(price) || Number(price) <= 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Price must be a positive number",
                },
                { status: 400 }
            );
        }

        // Check if category ID is valid
        if (!ObjectId.isValid(categoryId)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid category ID",
                },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const categories = db.collection("categories");
        const foods = db.collection("foods");

        // Check if category exists
        const category = await categories.findOne({
            _id: new ObjectId(categoryId),
        });

        if (!category) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Category not found",
                },
                { status: 404 }
            );
        }

        // Update food in database
        const result = await foods.updateOne(
            {
                _id: new ObjectId(id),
            },
            {
                $set: {
                    name,
                    description: description || "",
                    price: Number(price),
                    categoryId: new ObjectId(categoryId),
                    image: image || "",
                    isAvailable: isAvailable !== false,
                    updatedAt: new Date(),
                },
            }
        );

        // Check if food was found
        if (result.matchedCount === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Food not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Food updated successfully",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Update food error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}


// DELETE - Delete single food
export async function DELETE(request, { params }) {
    try {
        // Verify Admin Authorization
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

        const { id } = await params;

        // Check if food ID is valid
        if (!ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid food ID",
                },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const foods = db.collection("foods");

        // Delete food from database
        const result = await foods.deleteOne({
            _id: new ObjectId(id),
        });

        // Food not found
        if (result.deletedCount === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Food not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Food deleted successfully",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Delete food error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
