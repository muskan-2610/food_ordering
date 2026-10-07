"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";

/* ── Inline SVG Decorative Icons & Elements ──────────────────── */
function HeartUnderlineIcon({ className = "w-20 h-12" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 85 52"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 28C16 23 4 15 4 8C4 3 8 1 12 1C15 1 18 3 20 6C22 3 25 1 29 1C33 1 37 3 37 8C37 15 25 23 22 28Z" />
      <path d="M10 44C26 38 52 38 78 45" />
    </svg>
  );
}

function ArrowDiagonalIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

/* ── 12 Curated Gallery Items Matching Figma #108:3015 ─────────── */
const GALLERY_ITEMS = [
  {
    id: "our-dishes",
    title: "Our Dishes",
    categories: ["Food", "Restaurant"],
    image: "/assets/gallery_1.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "restaurant-ambience",
    title: "Restaurant Ambience",
    categories: ["Ambience", "Restaurant"],
    image: "/assets/photo_9b0f88.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "chefs-specials",
    title: "Chef’s Specials",
    categories: ["Food"],
    image: "/assets/photo_ad3148.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "beverages",
    title: "Beverages",
    categories: ["Beverages"],
    image: "/assets/photo_a38a4b.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "indoor-seating",
    title: "Indoor Seating",
    categories: ["Ambience", "Restaurant"],
    image: "/assets/photo_2d8bab.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "fresh-healthy",
    title: "Fresh & Healthy",
    categories: ["Food"],
    image: "/assets/photo_14417f.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "behind-the-kitchen",
    title: "Behind The Kitchen",
    categories: ["Kitchen", "Restaurant"],
    image: "/assets/restaurant_interior.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "desserts",
    title: "Desserts",
    categories: ["Desserts", "Food"],
    image: "/assets/photo_bb3d87.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "outdoor-seating",
    title: "Outdoor Seating",
    categories: ["Ambience", "Restaurant"],
    image: "/assets/gallery_4.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "food-variety",
    title: "Food Variety",
    categories: ["Food"],
    image: "/assets/gallery_2.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "our-decor",
    title: "Our Decor",
    categories: ["Ambience", "Restaurant"],
    image: "/assets/photo_002b23.png",
    aspectDesktop: "col-span-1",
  },
  {
    id: "special-moments",
    title: "Special Moments",
    categories: ["Events", "Restaurant"],
    image: "/assets/photo_7a1371.png",
    aspectDesktop: "col-span-1",
  },
];

/* ── Available Filters Matching Figma #108:3059 ───────────────── */
const FILTER_CATEGORIES = [
  "All",
  "Restaurant",
  "Food",
  "Kitchen",
  "Ambience",
  "Beverages",
  "Desserts",
  "Events",
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);

  /* Filter items based on selected category */
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === "All") return true;
    return item.categories.includes(activeFilter);
  });

  return (
    <div className="min-h-screen bg-[#F8F2E7] relative overflow-x-hidden selection:bg-[#C8965B]/20 pb-20">
      {/* ── Background Paper Texture Overlay (#108:3016) ──────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 z-0"
        style={{
          backgroundImage:
            "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* ── Top-Right Decorative Plate & Herbs (#108:3048) ────── */}
      <div className="hidden xl:block absolute right-0 top-12 pointer-events-none opacity-80 z-10 w-[240px] h-[300px]">
        <Image
          src="/assets/decorative_plate_and_basil_dd8021.png"
          alt=""
          fill
          className="object-contain object-right-top"
        />
      </div>

      {/* ── Floating Basil Leaf Accent (#108:3055) ────────────── */}
      <div className="hidden lg:block absolute right-72 top-48 pointer-events-none opacity-70 z-10 w-16 h-16">
        <Image
          src="/assets/floating_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* ========================================================= */}
      {/* 1. GALLERY INTRODUCTION & HERO (#108:3047)                */}
      {/* ========================================================= */}
      <section className="relative z-20 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 pt-8 sm:pt-14 pb-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8">
          {/* Left: Titles & Subtitle */}
          <div className="max-w-4xl flex flex-col items-start gap-4 sm:gap-5">
            {/* Eyebrow (#108:3049) */}
            <div className="flex items-center gap-4">
              <span className="w-10 sm:w-11 h-[1.5px] bg-[#D9BB95]" />
              <span
                className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#96501F] uppercase"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                O U R &nbsp; G A L L E R Y
              </span>
              <span className="w-10 sm:w-11 h-[1.5px] bg-[#D9BB95]" />
            </div>

            {/* Main Headline (#108:3053, Playfair Bold 98px) */}
            <h1
              className="font-serif font-bold text-[#0D130B] tracking-tight leading-[1.08]"
              style={{
                fontFamily: "Playfair Display, Lora, serif",
                fontSize: "clamp(38px, 6vw, 98px)",
              }}
            >
              Our <span className="text-[#96501F]">Food</span> Gallery
            </h1>

            {/* Subtitle (#108:3054, Arimo 27px) */}
            <p
              className="text-[#777B70] text-base sm:text-xl lg:text-[25px] leading-relaxed max-w-3xl"
              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
            >
              A glimpse of our delicious journey — food, ambience, and the
              moments that make Savoré special.
            </p>
          </div>

          {/* Right: Handwritten Annotation (#108:3056, Caveat 44px) */}
          <div className="hidden md:flex items-center gap-4 xl:self-center pr-6 xl:pr-12">
            <div className="flex flex-col text-right">
              <span
                className="text-[#96501F] text-3xl sm:text-4xl lg:text-[44px] leading-tight select-none"
                style={{
                  fontFamily: "var(--font-caveat), 'Caveat', cursive",
                }}
              >
                Good Food
                <br />
                Good Mood
              </span>
            </div>
            <HeartUnderlineIcon className="w-16 h-12 text-[#96501F] -rotate-6" />
          </div>
        </div>

        {/* ======================================================= */}
        {/* 2. GALLERY CATEGORY FILTERS (#108:3059)                 */}
        {/* ======================================================= */}
        <div className="mt-10 sm:mt-14 pb-4 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-3 sm:gap-4 min-w-max">
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`px-6 sm:px-8 py-3 rounded-full text-sm sm:text-base font-bold transition-all select-none shadow-2xs ${
                    isActive
                      ? "bg-[#263F1B] text-[#FFFFFF] shadow-sm scale-100"
                      : "bg-[#FCF9F2] hover:bg-[#E8EBDC] hover:text-[#263F1B] text-[#282C27] border border-transparent"
                  }`}
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. EDITORIAL GALLERY GRID (#108:3076)                     */}
      {/* ========================================================= */}
      <section className="relative z-20 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 py-4">
        {filteredItems.length === 0 ? (
          /* Empty Filter State */
          <div className="bg-[#FCF9F2] rounded-[24px] border border-[#E8D5B8] p-12 text-center my-8">
            <h3
              className="font-serif font-bold text-2xl text-[#0D130B] mb-2"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              No images found in this category
            </h3>
            <p className="text-sm text-[#777B70] mb-6">
              Try exploring other gallery filters above to see more moments.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="px-6 py-2.5 rounded-full bg-[#263F1B] text-white text-sm font-semibold"
            >
              View All Photos
            </button>
          </div>
        ) : (
          /* Gallery Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="group relative h-[240px] sm:h-[238px] rounded-[16px] overflow-hidden border border-[#61543C]/25 hover:border-[#263F1B] hover:border-2 transition-all cursor-pointer shadow-2xs"
              >
                {/* Photo Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Bottom Scrim Gradient (#108:3080) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent group-hover:from-black/85 transition-opacity" />

                {/* Bottom Caption and Action Button (#108:3081) */}
                <div className="absolute left-0 right-0 bottom-0 p-4 sm:p-5 flex items-center justify-between">
                  <h3
                    className="font-sans font-medium text-white text-base sm:text-lg lg:text-[19px] tracking-wide truncate pr-2 select-none"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    {item.title}
                  </h3>

                  {/* Glass Arrow Button (#108:3250) */}
                  <div className="w-[37px] h-[37px] rounded-full border border-white/75 bg-black/20 backdrop-blur-2xs flex items-center justify-center text-white flex-shrink-0 group-hover:bg-[#263F1B] group-hover:border-[#263F1B] transition-colors shadow-xs">
                    <ArrowDiagonalIcon className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Bottom Culinary CTA Banner ──────────────────────── */}
        <div className="mt-14 sm:mt-20 bg-[#FCF9F2] rounded-[28px] border border-[#E8D5B8] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="max-w-xl text-center md:text-left">
            <h3
              className="font-serif font-bold text-2xl sm:text-3xl text-[#0D130B] mb-2"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              Inspired by our culinary gallery?
            </h3>
            <p
              className="text-sm sm:text-base text-[#777B70]"
              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
            >
              Taste the passion, aroma, and craft. Order your favorite dishes
              online for quick delivery or takeout.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/menu"
              className="px-8 py-3.5 rounded-full bg-[#263F1B] hover:bg-[#1a2d12] text-white text-sm sm:text-base font-semibold flex items-center gap-3 transition-all shadow-md active:scale-95"
            >
              <span>Explore Our Menu</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. LIGHTBOX / EXPANDED IMAGE MODAL                        */}
      {/* ========================================================= */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FCFAF5] rounded-[24px] max-w-4xl w-full overflow-hidden shadow-2xl relative border border-[#EDE2CE]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            {/* Expanded Photo */}
            <div className="relative w-full h-[360px] sm:h-[500px] bg-black">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                className="object-contain"
              />
            </div>

            {/* Modal Caption & Details */}
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3
                  className="font-serif font-bold text-2xl text-[#0D130B]"
                  style={{ fontFamily: "Playfair Display, Lora, serif" }}
                >
                  {lightboxItem.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {lightboxItem.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1 rounded-full bg-[#E8EBDC] text-[#263F1B] text-xs font-semibold"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/menu"
                className="px-6 py-2.5 rounded-full bg-[#263F1B] text-white text-xs font-semibold hover:bg-[#1a2d12] transition-colors self-start sm:self-auto"
              >
                Order Online
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
