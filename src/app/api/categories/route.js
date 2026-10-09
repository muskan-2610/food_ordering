import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";

// POST CREATE A CATEGORY
export async function POST(request) {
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

        // Check duplicate category
        const existingCategory = await categories.findOne({
            name: name,
        });

        if (existingCategory) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Category already exists",
                },
                { status: 409 }
            );
        }

        // Create category
        const newCategory = {
            name,
            description: description || "",
            createdAt: new Date(),
        };

        const result = await categories.insertOne(newCategory);

        return NextResponse.json(
            {
                success: true,
                message: "Category created successfully",
                category: {
                    id: result.insertedId,
                    name: newCategory.name,
                    description: newCategory.description,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Create category error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}


// GET ALL CATEGORIES
export async function GET() {
    try {
        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const categories = db.collection("categories");

        // Get all categories
        const allCategories = await categories
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        return NextResponse.json(
            {
                success: true,
                categories: allCategories,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get categories error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}



// Update Category (PUT)
export async function PUT(request, { params }) {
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
                    name,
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

