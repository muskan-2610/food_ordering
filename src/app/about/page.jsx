import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

/* ── Inline SVG Icons matching Figma #83:11921 ────────────────── */
function OrganicLeafIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function ChefHatIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
      <line x1="6" y1="17" x2="18" y2="17" />
    </svg>
  );
}

function UsersRoundIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 21a8 8 0 0 0-16 0" />
      <circle cx="10" cy="8" r="5" />
      <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
    </svg>
  );
}

function StarMedalIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function HandDrawnHeartIcon({ className = "w-14 h-14" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 58"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M29.5 53.5C23.5 48.5 7.5 36.5 4 23.5C0.5 10.5 12.5 3 22 7C27.5 9.5 29.5 15.5 29.5 15.5C29.5 15.5 32 9.5 38 7C47 3 59 10.5 56 23.5C53 36.5 36.5 48.5 29.5 53.5Z" />
    </svg>
  );
}

function SpicesFlavorIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a5 5 0 0 0-5 5v14a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7a5 5 0 0 0-5-5Z" />
      <path d="M7 11h10" />
      <path d="M9 16h6" />
    </svg>
  );
}

function DiningSparkleIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

function SustainabilityIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
      <path d="M7 3.34V5a3 3 0 0 0 3 3v0a2 2 0 0 1 2 2v0c0 1.1.9 2 2 2v0a2 2 0 0 0 2-2v0c0-1.1.9-2 2-2h3.17" />
      <path d="M11 21.95V18a2 2 0 0 0-2-2v0a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

export const metadata = {
  title: "About Us | Savoré Restaurant & Kitchen",
  description:
    "Discover the story of Savoré, founded by Chef Arjun Mehta. Learn about our passion for authentic flavors, farm-fresh ingredients, and memorable dining experiences.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBF5EB] relative overflow-x-hidden selection:bg-[#C8965B]/20">
      {/* ── Subtle Background Paper Texture (#83:11922) ────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35 z-0"
        style={{
          backgroundImage:
            "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* ========================================================= */}
      {/* 1. STORY & RESTAURANT HERO SECTION (#119:1645)            */}
      {/* ========================================================= */}
      <section className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 pt-8 sm:pt-14 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ── Left Column: Story & Founder Narrative (#119:1646) ─ */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start gap-6 sm:gap-8">
            {/* Eyebrow (#119:1649) */}
            <div className="flex items-center gap-6">
              <span
                className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#98501F] uppercase"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                O U R &nbsp; S T O R Y
              </span>
              <span className="w-14 sm:w-16 h-[2px] bg-[#C2926B]" />
            </div>

            {/* Headline (#119:1652, Playfair SemiBold 86px & 94px) */}
            <h1
              className="font-serif font-semibold text-[#11130F] tracking-tight leading-[1.04]"
              style={{
                fontFamily: "Playfair Display, Lora, serif",
                fontSize: "clamp(42px, 5.8vw, 86px)",
              }}
            >
              A Passion For{" "}
              <span
                className="block text-[#6E3710]"
                style={{ fontSize: "clamp(46px, 6.2vw, 94px)" }}
              >
                Great Food
              </span>
            </h1>

            {/* Narrative Paragraph (#119:1653, Arimo 22px, #72736C) */}
            <p
              className="text-[#72736C] text-base sm:text-lg lg:text-[21px] leading-[1.5] max-w-[560px]"
              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
            >
              At Savoré, we believe food is more than just a meal — it’s an
              experience. Our journey began with a simple idea: to bring
              restaurant-quality food to your home with authentic flavours,
              fresh ingredients, and unforgettable taste.
            </p>

            {/* Quote Card (#83:12452, #F6EAD5, 32px rounded) */}
            <div className="w-full bg-[#F6EAD5] rounded-[32px] p-6 sm:p-8 flex items-center justify-center gap-4 sm:gap-6 shadow-2xs border border-[#EDE0CC]">
              <span
                className="font-serif font-bold text-[#98501F] text-4xl sm:text-5xl leading-none select-none self-start"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                “
              </span>
              <blockquote
                className="font-serif font-medium italic text-[#77421D] text-lg sm:text-2xl text-center leading-[1.25]"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                “Good food brings
                <br />
                people together.”
              </blockquote>
            </div>

            {/* Chef Arjun Mehta Attribution (#83:12453) */}
            <div className="flex items-center gap-6 pt-2">
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#C2926B]/50 shadow-sm flex-shrink-0">
                <Image
                  src="/assets/chef_portrait.png"
                  alt="Chef Arjun Mehta"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3
                  className="font-bold text-[#11130F] text-lg sm:text-xl"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Chef Arjun Mehta
                </h3>
                <span
                  className="text-sm sm:text-base text-[#72736C]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Founder, Savoré
                </span>
              </div>
            </div>
          </div>

          {/* ── Right Column: Restaurant Ambience Photo (#83:11923) ─ */}
          <div className="lg:col-span-6 xl:col-span-7 relative w-full h-[390px] sm:h-[540px] lg:h-[680px] xl:h-[720px] rounded-[32px] overflow-hidden shadow-xl border border-[#EDE2CE]">
            {/* Restaurant Interior Photography */}
            <Image
              src="/assets/restaurant_interior.png"
              alt="Savoré Restaurant Ambience"
              fill
              priority
              className="object-cover object-center"
            />

            {/* Handwritten Annotation Backdrop & Badge (#83:11925) */}
            <div className="absolute right-4 sm:right-8 bottom-4 sm:bottom-8 bg-[#172012]/75 backdrop-blur-sm rounded-[24px] p-5 sm:p-7 flex items-center gap-4 sm:gap-6 border border-white/20 shadow-2xl">
              <div className="flex flex-col">
                <span
                  className="text-[#F4ECD9] text-3xl sm:text-5xl leading-tight select-none"
                  style={{
                    fontFamily: "var(--font-caveat), 'Caveat', cursive",
                  }}
                >
                  Good Food
                  <br />
                  Good People
                </span>
              </div>
              <HandDrawnHeartIcon className="w-10 h-10 sm:w-14 sm:h-14 text-[#F4ECD9] flex-shrink-0" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. STATISTICS STRIP (#83:11994)                           */}
      {/* ========================================================= */}
      <section className="relative z-10 w-full bg-[#FCF7EF] border-y border-[#E8D5B8]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 items-center">
            {/* Stat 1: 100% Fresh Ingredients */}
            <div className="flex items-center gap-4 sm:gap-6 lg:border-r border-[#E8D5B8] lg:pr-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <OrganicLeafIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span
                  className="block font-bold text-[#11130F] text-2xl sm:text-3xl lg:text-[31px]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  100%
                </span>
                <span
                  className="text-xs sm:text-sm lg:text-[17px] text-[#72736C]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Fresh Ingredients
                </span>
              </div>
            </div>

            {/* Stat 2: 50+ Delicious Dishes */}
            <div className="flex items-center gap-4 sm:gap-6 lg:border-r border-[#E8D5B8] lg:pr-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <ChefHatIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span
                  className="block font-bold text-[#11130F] text-2xl sm:text-3xl lg:text-[31px]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  50+
                </span>
                <span
                  className="text-xs sm:text-sm lg:text-[17px] text-[#72736C]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Delicious Dishes
                </span>
              </div>
            </div>

            {/* Stat 3: 10K+ Happy Customers */}
            <div className="flex items-center gap-4 sm:gap-6 lg:border-r border-[#E8D5B8] lg:pr-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <UsersRoundIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span
                  className="block font-bold text-[#11130F] text-2xl sm:text-3xl lg:text-[31px]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  10K+
                </span>
                <span
                  className="text-xs sm:text-sm lg:text-[17px] text-[#72736C]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Happy Customers
                </span>
              </div>
            </div>

            {/* Stat 4: 4.8 ★ Average Rating */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <StarMedalIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span
                  className="block font-bold text-[#11130F] text-2xl sm:text-3xl lg:text-[31px]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  4.8 <span className="text-[#98501F]">★</span>
                </span>
                <span
                  className="text-xs sm:text-sm lg:text-[17px] text-[#72736C]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Average Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. OUR VALUES SECTION (#83:12023)                         */}
      {/* ========================================================= */}
      <section className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20">
        {/* Section Header: Title & Action Link */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 sm:mb-14">
          <div className="flex items-center gap-4 sm:gap-6">
            <h2
              className="font-serif font-semibold text-[#11130F] text-2xl sm:text-3xl lg:text-[38px] tracking-tight"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              Our Values
            </h2>
            <span className="w-10 sm:w-12 h-[2px] bg-[#C2926B]" />
          </div>

          <Link
            href="/menu"
            className="text-sm sm:text-base font-medium text-[#98501F] hover:text-[#6E3710] inline-flex items-center gap-2 group transition-colors"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            <span>Learn More About Us</span>
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        {/* 4 Value Cards (#83:12029) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Value 1: Quality Ingredients */}
          <div className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[24px] p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-[#C2926B]/60 transition-all flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <OrganicLeafIcon className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3
                className="font-serif font-bold text-[#11130F] text-lg sm:text-xl leading-snug"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                Quality Ingredients
              </h3>
              <p
                className="text-xs sm:text-sm text-[#72736C] leading-relaxed"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                We source the freshest ingredients for authentic taste.
              </p>
            </div>
          </div>

          {/* Value 2: Authentic Flavours */}
          <div className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[24px] p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-[#C2926B]/60 transition-all flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <SpicesFlavorIcon className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3
                className="font-serif font-bold text-[#11130F] text-lg sm:text-xl leading-snug"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                Authentic Flavours
              </h3>
              <p
                className="text-xs sm:text-sm text-[#72736C] leading-relaxed"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Traditional recipes with a modern touch.
              </p>
            </div>
          </div>

          {/* Value 3: A Memorable Experience */}
          <div className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[24px] p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-[#C2926B]/60 transition-all flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <DiningSparkleIcon className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3
                className="font-serif font-bold text-[#11130F] text-lg sm:text-xl leading-snug"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                A Memorable Experience
              </h3>
              <p
                className="text-xs sm:text-sm text-[#72736C] leading-relaxed"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Great food, warm ambience, and happy people.
              </p>
            </div>
          </div>

          {/* Value 4: Sustainable Practices */}
          <div className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[24px] p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-[#C2926B]/60 transition-all flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-[#F6EAD5] text-[#98501F] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <SustainabilityIcon className="w-7 h-7" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3
                className="font-serif font-bold text-[#11130F] text-lg sm:text-xl leading-snug"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                Sustainable Practices
              </h3>
              <p
                className="text-xs sm:text-sm text-[#72736C] leading-relaxed"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                We care for our community and the environment.
              </p>
            </div>
          </div>
        </div>

        {/* ── Culinary Invitation CTA ──────────────────────────── */}
        <div className="mt-14 sm:mt-18 bg-[#F6EAD5] rounded-[32px] p-8 sm:p-12 text-center flex flex-col items-center border border-[#EDE0CC] shadow-xs">
          <span
            className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#98501F] uppercase mb-2"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            T A S T E &nbsp; T H E &nbsp; T R A D I T I O N
          </span>
          <h3
            className="font-serif font-bold text-[#11130F] text-2xl sm:text-4xl max-w-xl mb-4 leading-tight"
            style={{ fontFamily: "Playfair Display, Lora, serif" }}
          >
            Ready to experience authentic culinary mastery?
          </h3>
          <p
            className="text-sm sm:text-base text-[#72736C] max-w-md mb-8 leading-relaxed"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            Explore our curated menu handcrafted by Chef Arjun Mehta and delivered directly to your doorstep.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/menu"
              className="px-8 py-3.5 rounded-full bg-[#45542E] hover:bg-[#344023] text-white text-sm sm:text-base font-semibold flex items-center gap-3 transition-all shadow-md active:scale-95"
            >
              <span>Explore Our Menu</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/gallery"
              className="px-7 py-3.5 rounded-full bg-[#FCFAF5] hover:bg-white text-[#55361F] border border-[#C2926B] text-sm sm:text-base font-semibold transition-all shadow-2xs"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
