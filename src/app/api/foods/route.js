import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { ensureDefaultFoods } from "@/lib/seedFoods";

// POST - Create food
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

        // Check category ID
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

        // Check category exists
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

        // Create food
        const newFood = {
            name,
            description: description || "",
            price: Number(price),
            categoryId: new ObjectId(categoryId),
            image: image || "",
            isAvailable: isAvailable !== false,
            createdAt: new Date(),
        };

        const result = await foods.insertOne(newFood);

        return NextResponse.json(
            {
                success: true,
                message: "Food created successfully",
                food: {
                    id: result.insertedId,
                    name: newFood.name,
                    description: newFood.description,
                    price: newFood.price,
                    categoryId: newFood.categoryId,
                    image: newFood.image,
                    isAvailable: newFood.isAvailable,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Create food error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}


//  get all 

export async function GET() {
    try {
        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db("food_ordering");
        const foods = db.collection("foods");

        // Ensure default menu items exist in database
        await ensureDefaultFoods(db);

        // Get all foods
        const allFoods = await foods
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        return NextResponse.json(
            {
                success: true,
                count: allFoods.length,
                foods: allFoods,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Get foods error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
