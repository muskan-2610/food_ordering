import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";



// POST CREATE A CATEGORY
export async function POST(request) {
    try {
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