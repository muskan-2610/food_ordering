import { FOOD_ITEMS } from "@/data/mockData";

/**
 * Ensures that all menu items from FOOD_ITEMS exist in the MongoDB database.
 * If any food item (such as "Gulab Jamun Saffron Cheesecake") does not exist by name or slug,
 * it is inserted into the `foods` collection with its genuine database price and details,
 * and associated with a category in the `categories` collection.
 * 
 * Existing database records (such as "Veg Fried Rice") are NEVER modified or deleted.
 */
export async function ensureDefaultFoods(db) {
  const foods = db.collection("foods");
  const categories = db.collection("categories");

  for (const item of FOOD_ITEMS) {
    const existing = await foods.findOne({
      $or: [{ name: item.name }, { slug: item.slug }],
    });

    if (!existing) {
      const categoryName = item.category || "Specialty";
      const categorySlug = item.categorySlug || categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

      let category = await categories.findOne({
        $or: [{ name: categoryName }, { slug: categorySlug }],
      });

      if (!category) {
        const catRes = await categories.insertOne({
          name: categoryName,
          slug: categorySlug,
          description: `${categoryName} selections`,
          createdAt: new Date(),
        });
        category = { _id: catRes.insertedId };
      }

      await foods.insertOne({
        name: item.name,
        slug: item.slug,
        description: item.description || "",
        price: Number(item.price),
        categoryId: category._id,
        category: categoryName,
        categorySlug: categorySlug,
        image: item.image || "",
        rating: item.rating || 4.8,
        reviews: item.reviews || 100,
        isVeg: item.isVeg !== false,
        isBestseller: !!item.isBestseller,
        prepTime: item.prepTime || "20-25 mins",
        calories: item.calories || "500 kcal",
        spiceLevel: item.spiceLevel || "Medium",
        ingredients: item.ingredients || [],
        isAvailable: true,
        createdAt: new Date(),
      });
    }
  }
}
