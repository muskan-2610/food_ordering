import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { ensureDefaultGallery } from "@/lib/seedGallery";
import { GALLERY_ITEMS } from "@/data/galleryData";

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("food_ordering");

    // Ensure gallery items are seeded idempotently in MongoDB
    await ensureDefaultGallery(db);

    const galleryCollection = db.collection("gallery");

    // Optional query param: category
    const { searchParams } = new URL(request.url);
    const categoryParam = searchParams.get("category");

    const query = {};
    if (categoryParam && categoryParam !== "All") {
      query.$or = [
        { category: categoryParam },
        { categories: categoryParam },
      ];
    }

    const items = await galleryCollection
      .find(query)
      .sort({ displayOrder: 1, _id: 1 })
      .toArray();

    return NextResponse.json(
      {
        success: true,
        count: items.length,
        gallery: items,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Gallery API error:", error);

    // Graceful fallback to static data in case of unexpected DB timeout
    return NextResponse.json(
      {
        success: true,
        count: GALLERY_ITEMS.length,
        gallery: GALLERY_ITEMS,
        fallback: true,
      },
      { status: 200 }
    );
  }
}
