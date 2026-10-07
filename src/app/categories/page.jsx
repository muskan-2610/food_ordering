"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRightIcon } from "@/components/ui/Icons";

/* ── Category Data matching Figma 83:14885 & mockData ──────── */
const CATEGORIES_DATA = [
  // Row 1
  {
    id: "pizza",
    name: "Pizza",
    slug: "pizza",
    image: "/assets/dish_pizza.png",
    count: "12 Dishes",
  },
  {
    id: "burgers",
    name: "Burger",
    slug: "burgers",
    image: "/assets/hero_food.png",
    count: "6 Dishes",
  },
  {
    id: "pasta",
    name: "Pasta",
    slug: "pasta",
    image: "/assets/category_banner.png",
    count: "8 Dishes",
  },
  {
    id: "indian",
    name: "Indian",
    slug: "indian",
    image: "/assets/restaurant_interior.png",
    count: "14 Dishes",
  },
  // Row 2
  {
    id: "chinese",
    name: "Chinese",
    slug: "chinese",
    image: "/assets/category_chinese.png",
    count: "10 Dishes",
  },
  {
    id: "beverages",
    name: "Beverages",
    slug: "beverages",
    image: "/assets/dessert.png",
    count: "15 Drinks",
  },
  {
    id: "desserts",
    name: "Desserts",
    slug: "desserts",
    image: "/assets/category_desserts.png",
    count: "9 Sweets",
  },
  {
    id: "snacks",
    name: "Snacks",
    slug: "snacks",
    image: "/assets/category_snacks.png",
    count: "7 Bites",
  },
];

/* ── Selection Flourish SVG (#83:15047, 38x42, stroke #42562C) ── */
function SelectionFlourish({ className = "w-9 h-10" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 38 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 36C6 24 14 12 32 6M12 28C16 20 24 14 34 12M4 18C10 14 20 12 28 14"
        stroke="#42562C"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Heart Flourish SVG (#83:14950, 90x55, stroke #BC814E) ──── */
function HeartFlourish({ className = "w-20 h-12" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 90 55"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M45 48C30 38 10 26 10 16C10 9 16 4 23 4C30 4 38 9 45 18C52 9 60 4 67 4C74 4 80 9 80 16C80 26 60 38 45 48Z"
        stroke="#BC814E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M75 14C80 16 84 21 82 27"
        stroke="#BC814E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── Handwritten Curved Underline (#83:14951, 90x20, stroke #BC814E) ── */
function CurvedUnderline({ className = "w-24 h-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 90 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 14C24 6 62 4 87 12C68 15 36 17 18 16"
        stroke="#BC814E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── Category Card Component matching Figma arch layout ─────── */
function FigmaCategoryCard({ category, isActive, onSelect }) {
  const router = useRouter();

  const handleArrowClick = (e) => {
    e.stopPropagation();
    router.push(`/menu?category=${category.slug}`);
  };

  return (
    <div
      onClick={() => onSelect(category.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onSelect(category.id);
        }
      }}
      className={`relative group cursor-pointer select-none transition-all duration-300 flex flex-col items-center justify-between mx-auto ${
        isActive
          ? "bg-[#EEF0E2] border-2 border-[#ACB893] shadow-md -translate-y-1"
          : "bg-[#FBF5EB] border border-[#EDE2CE]/80 hover:border-[#B59767] hover:-translate-y-1 hover:shadow-lg"
      }`}
      style={{
        width: "100%",
        maxWidth: "292px",
        height: "308px",
        borderRadius: "145px 145px 32px 32px",
        padding: "0px 24px 30px",
      }}
    >
      {/* Active selection flourish */}
      {isActive && (
        <div className="absolute -top-3.5 -left-3.5 pointer-events-none z-20 animate-fade-in">
          <SelectionFlourish className="w-10 h-11" />
        </div>
      )}

      {/* Arch Image Container (Figma: borderRadius: 145px, fill: #F7EAD6) */}
      <div
        className="relative w-full overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]"
        style={{
          height: "220px",
          borderRadius: "145px",
          backgroundColor: "#F7EAD6",
          marginTop: "0px",
        }}
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-108"
          sizes="(max-width: 640px) 260px, 292px"
        />
        {/* Subtle inner arch shadow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.06)",
            borderRadius: "145px",
          }}
        />
      </div>

      {/* Category Name (Figma: Arimo Bold 24px, #16120C) */}
      <div className="w-full flex items-center justify-center pt-2">
        <h3
          className="font-bold text-[#16120C] text-center tracking-tight transition-colors"
          style={{
            fontSize: "24px",
            lineHeight: "28px",
            fontFamily: "Arimo, Inter, sans-serif",
          }}
        >
          {category.name}
        </h3>
      </div>

      {/* Floating Action Button (Figma: x: 214, y: 238, 49x49, circle) */}
      <button
        type="button"
        onClick={handleArrowClick}
        aria-label={`View ${category.name} menu`}
        className={`absolute bottom-3 right-3 flex items-center justify-center rounded-full transition-all duration-200 z-10 shadow-sm ${
          isActive
            ? "bg-[#42562C] border border-[#ACB893] text-white hover:bg-[#344422] scale-105"
            : "bg-[#F5E2C5] border border-[#B59767]/40 text-[#55361F] hover:bg-[#EBCDA3] hover:border-[#B59767] group-hover:scale-105"
        }`}
        style={{
          width: "49px",
          height: "49px",
        }}
      >
        <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}

export default function CategoriesPage() {
  const router = useRouter();
  const [activeCategoryId, setActiveCategoryId] = useState("pizza");

  const row1 = CATEGORIES_DATA.slice(0, 4);
  const row2 = CATEGORIES_DATA.slice(4, 8);

  return (
    <div className="min-h-screen bg-[#F8F0E3] relative overflow-x-hidden selection:bg-[#C8965B]/20">
      {/* ── Background Paper Texture Overlay ─────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 z-0"
        style={{
          backgroundImage: "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* ── Figma Decorative Photography Elements ───────────── */}
      {/* Left Top / Middle: Lower basil leaves (#83:14892, 58x166) */}
      <div
        className="hidden xl:block absolute left-0 top-[600px] pointer-events-none opacity-80 z-10"
        style={{ width: "58px", height: "166px" }}
      >
        <Image
          src="/assets/leaf_decoration.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Left Bottom: Tomato and basil scene (#83:14891, 220x268) */}
      <div
        className="hidden lg:block absolute left-0 bottom-10 pointer-events-none opacity-85 z-10"
        style={{ width: "220px", height: "268px" }}
      >
        <Image
          src="/assets/tomato_scene.png"
          alt=""
          fill
          className="object-contain object-left-bottom"
        />
      </div>

      {/* Right Top: Upper basil leaves (#83:14888, 120x200) */}
      <div
        className="hidden xl:block absolute right-0 top-[120px] pointer-events-none opacity-75 z-10"
        style={{ width: "120px", height: "200px" }}
      >
        <Image
          src="/assets/decorative_basil.png"
          alt=""
          fill
          className="object-contain object-right-top"
        />
      </div>

      {/* Right Middle: Floating basil leaf (#83:14889, 140x144) */}
      <div
        className="hidden xl:block absolute right-6 top-[340px] pointer-events-none opacity-70 z-10"
        style={{ width: "140px", height: "144px" }}
      >
        <Image
          src="/assets/floating_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Right Bottom: Chilli and linen scene (#83:14893, 220x336) */}
      <div
        className="hidden lg:block absolute right-0 bottom-6 pointer-events-none opacity-85 z-10"
        style={{ width: "220px", height: "336px" }}
      >
        <Image
          src="/assets/chilli_scene.png"
          alt=""
          fill
          className="object-contain object-right-bottom"
        />
      </div>

      {/* ── Main Container (Figma 1600px layout width) ──────── */}
      <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-20">

        {/* ===================================================== */}
        {/* SECTION 1: CATEGORY INTRODUCTION (Figma #83:14941)    */}
        {/* ===================================================== */}
        <section className="relative mb-12 sm:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

            {/* Left: Introduction copy */}
            <div className="max-w-[1100px]">
              {/* Eyebrow: Separator, EXPLORE BY CATEGORY, Separator */}
              <div className="flex items-center gap-4 mb-3 sm:mb-4">
                <span
                  className="bg-[#BE824B] inline-block"
                  style={{ width: "29px", height: "1.5px" }}
                />
                <span
                  className="font-bold text-[#A46A3D] uppercase tracking-[0.3em] text-xs sm:text-sm"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  EXPLORE BY CATEGORY
                </span>
                <span
                  className="bg-[#BE824B] inline-block"
                  style={{ width: "75px", height: "1.5px" }}
                />
              </div>

              {/* Main Heading: Explore By Category (#83:14947, 100px Playfair Display) */}
              <h1
                className="font-serif font-bold tracking-tight text-[#080C08] leading-none mb-4"
                style={{
                  fontSize: "clamp(42px, 6vw, 100px)",
                  lineHeight: "1.08",
                }}
              >
                Explore By{" "}
                <span className="text-[#8E4717] italic font-normal">
                  Category
                </span>
              </h1>

              {/* Subtitle (#83:14948, Arimo 30px / 36px, #636666) */}
              <p
                className="text-[#636666] font-normal leading-relaxed"
                style={{
                  fontSize: "clamp(16px, 2.2vw, 30px)",
                  lineHeight: "1.3",
                  fontFamily: "Arimo, Inter, sans-serif",
                }}
              >
                Discover a variety of cuisines for every craving.
              </p>
            </div>

            {/* Right: Handwritten Accent & Flourishes (Figma: Caveat 43px, #9E582B) */}
            <div className="relative self-end hidden lg:flex flex-col items-center pr-8 pb-2 select-none">
              <div
                className="font-handwriting text-[#9E582B] text-center whitespace-pre leading-tight"
                style={{
                  fontSize: "43px",
                  lineHeight: "40px",
                }}
              >
                Good{"\n"}  Food{"\n"}Good Mood
              </div>

              {/* Heart Flourish (#83:14950) */}
              <div className="absolute -top-3 -right-6 pointer-events-none opacity-85">
                <HeartFlourish className="w-16 h-12" />
              </div>

              {/* Handwritten Curved Underline (#83:14951) */}
              <div className="mt-2 pointer-events-none opacity-85">
                <CurvedUnderline className="w-24 h-5" />
              </div>
            </div>

          </div>
        </section>

        {/* ===================================================== */}
        {/* SECTION 2: CATEGORY GRID (Figma #83:14952)            */}
        {/* ===================================================== */}
        <section className="mb-14 sm:mb-20">
          {/* Row 1 (Pizza, Burger, Pasta, Indian) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-9 mb-8 sm:mb-10 justify-items-center">
            {row1.map((cat) => (
              <FigmaCategoryCard
                key={cat.id}
                category={cat}
                isActive={activeCategoryId === cat.id}
                onSelect={(id) => setActiveCategoryId(id)}
              />
            ))}
          </div>

          {/* Row 2 (Chinese, Beverages, Desserts, Snacks) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-9 justify-items-center">
            {row2.map((cat) => (
              <FigmaCategoryCard
                key={cat.id}
                category={cat}
                isActive={activeCategoryId === cat.id}
                onSelect={(id) => setActiveCategoryId(id)}
              />
            ))}
          </div>
        </section>

        {/* ===================================================== */}
        {/* SECTION 3: VIEW ALL CATEGORIES CTA (#83:15048)        */}
        {/* ===================================================== */}
        <section className="flex items-center justify-center gap-4 sm:gap-8 my-8 sm:my-12">
          {/* Left Separator */}
          <div
            className="hidden sm:block flex-1 max-w-[320px] bg-[#EAE3D7] h-[1.5px]"
            aria-hidden="true"
          />

          {/* CTA Button (Figma: 308x64, rounded-100, #F5E2C5 bg, #B59767 border, #8E4717 text) */}
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-4 px-8 py-4 sm:py-5 rounded-full bg-[#F5E2C5] border border-[#B59767] text-[#8E4717] font-bold text-base sm:text-lg transition-all duration-300 hover:bg-[#EBCDA3] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] select-none"
            style={{
              minWidth: "280px",
              maxWidth: "340px",
              fontFamily: "Arimo, Inter, sans-serif",
            }}
          >
            <span>View All Categories</span>
            <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Right Separator */}
          <div
            className="hidden sm:block flex-1 max-w-[320px] bg-[#EAE3D7] h-[1.5px]"
            aria-hidden="true"
          />
        </section>

      </div>
    </div>
  );
}
