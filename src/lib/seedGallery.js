import { GALLERY_ITEMS } from "@/data/galleryData";

/**
 * Ensures that all 15 gallery items exist in the MongoDB database collection `gallery`.
 * Idempotently creates or updates the gallery items matching on `slug`.
 * Does not create duplicate records if run multiple times.
 */
export async function ensureDefaultGallery(db) {
  const gallery = db.collection("gallery");

  for (const item of GALLERY_ITEMS) {
    await gallery.updateOne(
      { slug: item.slug },
      {
        $set: {
          slug: item.slug,
          title: item.title,
          category: item.category,
          categories: item.categories,
          imageUrl: item.imageUrl,
          image: item.image,
          altText: item.altText,
          alt: item.alt,
          displayOrder: item.displayOrder,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );
  }

  try {
    await gallery.createIndex({ slug: 1 }, { unique: true });
    await gallery.createIndex({ displayOrder: 1 });
  } catch {
    // Non-fatal if index already exists
  }
}
