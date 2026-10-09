import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";

// GET - Get single category
export async function GET(request, { params }) {
    try {
        const { id } = await params;

        // Check if ID is valid
        if (!ObjectId.isValid(id)) {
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

        // Find category
        const category = await categories.findOne({
            _id: new ObjectId(id),
        });

        // Category not found
        if (!category) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Category not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                category,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get category error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}


// PUT - Update single category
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

        // Check if ID is valid
        if (!ObjectId.isValid(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid category ID",
                },
                { status: 400 }
            );
        }

        // Get data from request body
        const body = await request.json();

        const { name, description } = body;

        // Check required field
        if (!name) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Category name is required",
                },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const categories = db.collection("categories");

        // Update category
        const result = await categories.updateOne(
            {
                _id: new ObjectId(id),
            },
            {
                $set: {
                    name: name,
                    description: description || "",
                    updatedAt: new Date(),
                },
            }
        );

        // Category not found
        if (result.matchedCount === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Category not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Category updated successfully",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Update category error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}


// 
// DELETE - Delete single category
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

        // Check if ID is valid
        if (!ObjectId.isValid(id)) {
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

        // Check if any foods are linked to this category
        const linkedFoodsCount = await foods.countDocuments({
            categoryId: new ObjectId(id),
        });

        if (linkedFoodsCount > 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Cannot delete category because it is linked to existing food items",
                },
                { status: 400 }
            );
        }

        // Delete category
        const result = await categories.deleteOne({
            _id: new ObjectId(id),
        });

        // Category not found
        if (result.deletedCount === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Category not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Category deleted successfully",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Delete category error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}