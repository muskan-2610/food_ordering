"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react"; // useEffect kept for data-fetch below
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import FoodCard from "@/components/food/FoodCard";
import { SearchInput } from "@/components/ui/Input";
import {
  SparkleIcon,
  LeafIcon,
  ShieldCheckIcon,
  StarIcon,
  CloseIcon,
  ChevronDownIcon,
} from "@/components/ui/Icons";
import { SpiceFlecks, DecorativeLeaf } from "@/components/ui/DecorativeElements";
import { FOOD_ITEMS } from "@/data/mockData";

const MENU_CATEGORIES = [
  { id: "all", name: "All", icon: "🍽️" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "burger", name: "Burger", icon: "🍔" },
  { id: "pasta", name: "Pasta", icon: "🍝" },
  { id: "indian", name: "Indian", icon: "🍛" },
  { id: "chinese", name: "Chinese", icon: "🥢" },
  { id: "beverages", name: "Beverages", icon: "🥤" },
  { id: "desserts", name: "Desserts", icon: "🍰" },
];

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category")?.toLowerCase() || "all";
  const initialSearch = searchParams.get("search") || "";

  // selectedCategory is seeded from the URL ?category= param on mount.
  // Subsequent navigation via category pills updates it directly.
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [dietFilter, setDietFilter] = useState("all"); // 'all' | 'veg' | 'non-veg'
  const [sortBy, setSortBy] = useState("popular"); // 'popular' | 'price-asc' | 'price-desc' | 'rating'

  const [dishes, setDishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/foods")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.foods)) {
          const normalized = data.foods.map((food) => {
            const dbId = (food._id || food.id).toString();
            return {
              ...food,
              id: dbId,
              foodId: dbId,
              _id: dbId,
            };
          });
          setDishes(normalized);
        }
      })
      .catch((err) => console.error("Failed to fetch foods from backend:", err))
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter & sort logic
  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      // Category filter
      if (selectedCategory !== "all") {
        const dishCat = (dish.categorySlug || dish.category || "").toLowerCase();
        if (!dishCat.includes(selectedCategory.toLowerCase())) {
          return false;
        }
      }

      // Diet filter
      if (dietFilter === "veg" && !dish.isVeg) return false;
      if (dietFilter === "non-veg" && dish.isVeg) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = (dish.name || "").toLowerCase().includes(q);
        const matchesDesc = (dish.description || "").toLowerCase().includes(q);
        const matchesCat = (dish.category || "").toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      // Default: popular / bestsellers first
      if (a.isBestseller && !b.isBestseller) return -1;
      if (!a.isBestseller && b.isBestseller) return 1;
      return (b.reviews || 0) - (a.reviews || 0);
    });
  }, [dishes, selectedCategory, searchQuery, dietFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#172012]">
      {/* ========================================================
          1. MENU HEADER & HERO BANNER (#31:6865)
          ======================================================== */}
      <section className="relative w-full border-b border-[#61543C]/15 py-12 lg:py-16 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/assets/Rustic Italian Kitchen Flat Lay.png"
            alt="Rustic Italian Kitchen Flat Lay"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7EF]/90 via-[#FAF7EF]/70 to-[#FAF7EF]/50 backdrop-blur-[0.5px]" />
        </div>

        <SpiceFlecks className="z-10" />

        <Container className="relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Title and Subtitle */}
            <div className="relative z-20 lg:col-span-7">
              {/* Overline (#31:6910) */}
              <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#FAF7EF]/90 backdrop-blur-xs border border-[#8F6B37]/25 shadow-xs">
                <span className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.25em] text-[#8F6B37] uppercase">
                  GOOD FOOD • GOOD PEOPLE
                </span>
              </div>

              {/* Heading (#31:6911, #31:6912) */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white-600 leading-[1.1] mb-4 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
                Explore <br />
                Our <span className="text-[#AE5521] italic font-serif">Menu</span>
              </h1>

              {/* Subtitle (#31:6913) */}
              <p className="font-sans text-base sm:text-lg text-[#3E3120] max-w-lg leading-relaxed font-medium drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)]">
                A wide range of delicious cuisines made with the finest ingredients.
              </p>
            </div>

            {/* Right Quality Medallion Highlights (#31:6917, #31:6924, #31:6931) */}
            <div className="relative z-20 lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FCFAF5]/95 backdrop-blur-xs border border-[#61543C]/20 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0">
                  <LeafIcon className="w-6 h-6 text-[#D9BB95]" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#172012]">
                    Fresh Ingredients
                  </h4>
                  <p className="font-sans text-xs text-[#83867C]">
                    100% Natural & Locally Sourced
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FCFAF5] border border-[#61543C]/15 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0">
                  <SparkleIcon className="w-6 h-6 text-[#D9BB95]" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#172012]">
                    Authentic Flavours
                  </h4>
                  <p className="font-sans text-xs text-[#83867C]">
                    Handcrafted Chef Recipes
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FCFAF5] border border-[#61543C]/15 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0">
                  <ShieldCheckIcon className="w-6 h-6 text-[#D9BB95]" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#172012]">
                    Great Experience
                  </h4>
                  <p className="font-sans text-xs text-[#83867C]">
                    Loved by Discerning Foodies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================
          2. MENU CATEGORIES & SORT BAR (#31:6964)
          ======================================================== */}
      <section className="sticky top-[69px] sm:top-[77px] z-30 bg-[#FBF8F1]/95 backdrop-blur-md border-b border-[#61543C]/15 py-4 shadow-xs">
        <Container>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Category Filter Pills (#31:6965) */}
            <div className="w-full lg:w-auto flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {MENU_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                      isActive
                        ? "bg-[#172012] text-[#FFFDF6] shadow-sm scale-105"
                        : "bg-[#FCFAF5] text-[#61543C] border border-[#61543C]/20 hover:border-[#C8965B] hover:text-[#172012]"
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Controls: Search, Diet Toggle, & Sort (#31:7013) */}
            <div className="w-full lg:w-auto flex flex-wrap items-center justify-between lg:justify-end gap-3">
              {/* Search Field */}
              <div className="w-full sm:w-56">
                <SearchInput
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter dishes..."
                  className="!h-9 text-xs"
                />
              </div>

              {/* Diet Toggle */}
              <div className="flex items-center rounded-full bg-[#FAF7EF] border border-[#61543C]/20 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setDietFilter("all")}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    dietFilter === "all"
                      ? "bg-[#172012] text-white"
                      : "text-[#61543C] hover:text-[#172012]"
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setDietFilter("veg")}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                    dietFilter === "veg"
                      ? "bg-emerald-700 text-white"
                      : "text-emerald-800 hover:text-emerald-950"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Veg
                </button>
                <button
                  type="button"
                  onClick={() => setDietFilter("non-veg")}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1 ${
                    dietFilter === "non-veg"
                      ? "bg-rose-700 text-white"
                      : "text-rose-800 hover:text-rose-950"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Non-Veg
                </button>
              </div>

              {/* Sort Dropdown (#31:7013) */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#83867C] hidden sm:inline">
                  Sort by:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#FCFAF5] border border-[#61543C]/20 text-[#172012] text-xs font-semibold px-3 py-2 rounded-full outline-none focus:border-[#C8965B] cursor-pointer"
                >
                  <option value="popular">Popularity</option>
                  <option value="rating">Top Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================
          3. MENU FOOD CARDS GRID (#31:7018)
          ======================================================== */}
      <section className="py-12 lg:py-16">
        <Container>
          {/* Active Filter Summary */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#61543C]/15">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#172012]">
                {selectedCategory === "all"
                  ? "All Dishes"
                  : `${
                      selectedCategory.charAt(0).toUpperCase() +
                      selectedCategory.slice(1)
                    } Selection`}
              </h2>
              <span className="text-xs text-[#83867C] font-medium">
                Showing {filteredDishes.length} handcrafted options
              </span>
            </div>

            {(selectedCategory !== "all" ||
              searchQuery ||
              dietFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  setDietFilter("all");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#AE5521] hover:underline cursor-pointer"
              >
                <CloseIcon className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Cards Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className="h-80 rounded-3xl bg-[#FCFAF5] border border-[#61543C]/10 animate-pulse p-4"
                />
              ))}
            </div>
          ) : filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDishes.map((dish) => (
                <FoodCard key={dish.id} food={dish} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#FCFAF5] rounded-3xl border border-[#61543C]/15 p-8 max-w-lg mx-auto">
              <span className="text-4xl block mb-3">🔍</span>
              <h3 className="font-serif text-xl font-bold text-[#172012] mb-2">
                No matching dishes found
              </h3>
              <p className="text-xs text-[#61543C] mb-6">
                Try searching for a different item or clear your active category filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  setDietFilter("all");
                }}
                className="px-6 py-2.5 rounded-full bg-[#172012] text-white text-xs font-bold hover:bg-[#263F1B] transition-colors"
              >
                View Full Menu
              </button>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen py-24 text-center">
          <div className="w-8 h-8 border-4 border-[#C8965B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <span className="text-sm font-semibold text-[#83867C]">
            Loading culinary menu...
          </span>
        </div>
      }
    >
      <MenuContent />
    </Suspense>
  );
}
