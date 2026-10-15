"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";
import {
  GALLERY_ITEMS as DEFAULT_GALLERY_ITEMS,
  GALLERY_FILTER_CATEGORIES,
} from "@/data/galleryData";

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

export default function GalleryPage() {
  const [galleryItems, setGalleryItems] = useState(DEFAULT_GALLERY_ITEMS);
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch gallery items from MongoDB API route
  useEffect(() => {
    let isMounted = true;
    async function loadGallery() {
      try {
        const res = await fetch("/api/gallery");
        if (res.ok) {
          const data = await res.json();
          if (
            data.success &&
            Array.isArray(data.gallery) &&
            data.gallery.length > 0
          ) {
            if (isMounted) setGalleryItems(data.gallery);
          }
        }
      } catch (err) {
        console.error("Failed to load gallery from MongoDB API:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadGallery();
    return () => {
      isMounted = false;
    };
  }, []);

  /* Filter items based on selected category */
  const filteredItems = galleryItems.filter((item) => {
    if (activeFilter === "All") return true;
    if (item.category === activeFilter) return true;
    if (Array.isArray(item.categories) && item.categories.includes(activeFilter)) {
      return true;
    }
    return false;
  });

  return (
    <div className="min-h-screen bg-[#F8F2E7] relative overflow-x-hidden selection:bg-[#C8965B]/20 pb-20">
      {/* ── Background Paper Texture Overlay (#108:3016) ──────── */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-0" />

      {/* ── Top-Right Decorative Plate & Herbs (#108:3048) ────── */}
      <div className="hidden xl:block absolute right-0 top-12 pointer-events-none opacity-80 z-10 w-[340px] h-[300px]">
        <Image
          src="/assets/decorative_plate_and_basil_dd8021.png"
          alt=""
          fill
          className="object-contain object-right-top"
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
              Our <span className="text-[#96501F] italic font-serif ">Restaurant</span> Gallery
            </h1>

            {/* Subtitle (#108:3054, Arimo 27px) */}
            <p
              className="text-[#777B70] text-base sm:text-xl lg:text-[25px] leading-relaxed max-w-3xl"
              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
            >
              A glimpse into the elegance, dining spaces, and architectural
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
            {GALLERY_FILTER_CATEGORIES.map((category) => {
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
              Try exploring other gallery filters above to see more spaces.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="px-6 py-2.5 rounded-full bg-[#263F1B] text-white text-sm font-semibold hover:bg-[#1a2d12] transition-colors"
            >
              View All Photos
            </button>
          </div>
        ) : (
          /* Gallery Cards Grid - Responsive mobile (1-col), tablet (2-col), desktop (3-col / 4-col) */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredItems.map((item) => {
              const imageSrc = item.imageUrl || item.image;
              const altText = item.altText || item.alt || item.title;

              return (
                <div
                  key={item.slug || item.id || item._id}
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[250px] sm:h-[260px] md:h-[280px] rounded-[18px] overflow-hidden border border-[#61543C]/25 hover:border-[#263F1B] hover:border-2 transition-all cursor-pointer shadow-xs hover:shadow-md"
                >
                  {/* Photo Image */}
                  <Image
                    src={imageSrc}
                    alt={altText}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Bottom Scrim Gradient (#108:3080) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent group-hover:from-black/90 transition-opacity" />

                  {/* Bottom Caption and Action Button (#108:3081) */}
                  <div className="absolute left-0 right-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                    <div className="flex-1 min-w-0 pr-2">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#D9BB95] mb-1">
                        {item.category}
                      </span>
                      <h3
                        className="font-sans font-medium text-white text-base sm:text-lg lg:text-[18px] tracking-wide truncate select-none leading-snug"
                        style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    {/* Glass Arrow Button (#108:3250) */}
                    <div className="w-[37px] h-[37px] rounded-full border border-white/75 bg-black/20 backdrop-blur-2xs flex items-center justify-center text-white flex-shrink-0 group-hover:bg-[#263F1B] group-hover:border-[#263F1B] transition-colors shadow-xs">
                      <ArrowDiagonalIcon className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Bottom Culinary CTA Banner ──────────────────────── */}
        <div className="mt-14 sm:mt-20 bg-[#FCF9F2] rounded-[28px] border border-[#E8D5B8] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="max-w-xl text-center md:text-left">
            <h3
              className="font-serif font-bold text-2xl sm:text-3xl text-[#0D130B] mb-2"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              Inspired by our ambience & dining spaces?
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
            <div className="relative w-full h-[360px] sm:h-[520px] bg-black">
              <Image
                src={lightboxItem.imageUrl || lightboxItem.image}
                alt={lightboxItem.altText || lightboxItem.alt || lightboxItem.title}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Modal Caption & Details */}
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#96501F]">
                  {lightboxItem.category}
                </span>
                <h3
                  className="font-serif font-bold text-2xl text-[#0D130B] mt-0.5"
                  style={{ fontFamily: "Playfair Display, Lora, serif" }}
                >
                  {lightboxItem.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {(lightboxItem.categories || [lightboxItem.category]).map((cat) => (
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
