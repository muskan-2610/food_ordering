"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import { Container } from "@/components/ui/Container";
import {
  SparkleIcon,
  LeafIcon,
  DeliveryTruckIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowRightIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
} from "@/components/ui/Icons";
import { SpiceFlecks, DecorativeLeaf } from "@/components/ui/DecorativeElements";
import { HOME_CATEGORIES } from "@/data/mockData";

export default function HomePage() {
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const handlePrevCategory = () => {
    setActiveCategoryIndex((prev) =>
      prev === 0 ? HOME_CATEGORIES.length - 1 : prev - 1
    );
  };

  const handleNextCategory = () => {
    setActiveCategoryIndex((prev) =>
      prev === HOME_CATEGORIES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#172012] selection:bg-[#C8965B]/20 selection:text-[#172012]">
      {/* ========================================================
          1. HERO SECTION (#23:3038)
          ======================================================== */}
      <section className="relative w-full bg-[#0D0B08] overflow-hidden min-h-[560px] lg:min-h-[640px] flex items-center">
        {/* Background Culinary Photography Layer (#26:8, #26:9, b0d4d198) */}
        <div className="absolute inset-0 z-0">
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-3/5 h-full opacity-40 lg:opacity-65 mix-blend-luminosity lg:mix-blend-normal">
            <Image
              src="/assets/hero_food.png"
              alt="Handcrafted culinary dining"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center lg:object-right"
            />
          </div>

          {/* Figma Linear Content Backdrop Gradient (#23:3069) */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0A0805] via-[#0A0805]/95 via-50% to-[#0A0805]/40 lg:to-transparent z-1"
            aria-hidden="true"
          />

          {/* Vignette Gradients (#23:3051, #23:3052) */}
          <div
            className="absolute right-10 top-12 w-80 h-60 rounded-full bg-radial from-[#0A0805]/90 to-transparent pointer-events-none z-1"
            aria-hidden="true"
          />
        </div>

        {/* Hero Content Layer */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Column: Headline, Subtitle, & CTAs (#23:3053) */}
          <div className="w-full lg:max-w-2xl flex flex-col items-start">
            {/* Badge / Fresh Food (#26:296) */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9BB95]/30 bg-[#1C160F]/60 backdrop-blur-md mb-6">
              <SparkleIcon className="w-3.5 h-3.5 text-[#C8965B]" />
              <span className="font-sans text-xs font-bold tracking-[0.2em] text-[#E5DFD2] uppercase">
                FRESH FOOD • GREAT FLAVORS
              </span>
            </div>

            {/* Main Headline (#23:3057, #23:3058, #23:3059) */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-[#FFFDF6] leading-[1.05] mb-6">
              A Taste <br />
              Beyond <br />
              <span className="italic text-[#AE5521] font-serif font-bold">
                Ordinary
              </span>
            </h1>

            {/* Subtitle (#23:3060) */}
            <p className="font-sans text-base sm:text-lg lg:text-xl text-[#E5DFD2]/80 max-w-lg leading-relaxed mb-8">
              Fresh ingredients. Authentic flavours.
              <br />
              Delivered to your doorstep.
            </p>

            {/* Actions Row (#23:3061) */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Primary Large CTA (#26:67) */}
              <Button
                href="/menu"
                variant="primary"
                size="lg"
                showArrow
                className="shadow-[0_4px_20px_rgba(174,85,33,0.4)]"
              >
                Order Now
              </Button>

              {/* Story Button (#26:103) */}
              <Button
                variant="story"
                size="lg"
                showPlay
                onClick={() => setStoryModalOpen(true)}
              >
                Watch Our Story
              </Button>
            </div>
          </div>

          {/* Right Column / Decorative Annotations (#23:3044) */}
          <div className="relative w-full lg:w-auto flex flex-col items-end gap-6 self-end lg:self-center">
            {/* Handwriting Callout Note (#23:3045) */}
            <div className="hidden sm:flex items-center gap-3 bg-[#1C160F]/80 backdrop-blur-md border border-[#61543C]/30 px-5 py-3 rounded-2xl shadow-lg">
              <span className="font-handwriting text-3xl text-[#ECE7DC] leading-none">
                Freshly Cooked With Love
              </span>
              <span className="text-[#C8965B] text-xl">✦</span>
            </div>

            {/* Ingredient Callout Annotation (#23:3047) */}
            <div className="hidden sm:flex items-center gap-3 bg-[#1C160F]/70 backdrop-blur-sm border border-[#61543C]/20 px-4 py-2.5 rounded-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-[#AE5521] animate-ping" />
              <div className="text-left">
                <span className="block font-sans text-xs font-bold text-[#FAF7EF] uppercase tracking-wider">
                  Premium Ingredients
                </span>
                <span className="block font-sans text-[11px] text-[#D9BB95]">
                  Farm-to-Table Certified
                </span>
              </div>
            </div>

            {/* Right Social Icons Column (#26:281, #26:286, #26:289) */}
            <div className="flex sm:flex-col items-center gap-3 bg-[#1C160F]/80 backdrop-blur-md border border-[#61543C]/25 p-2 rounded-full sm:rounded-2xl shadow-md">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#E5DFD2] hover:text-[#C8965B] hover:bg-[#FAF7EF]/10 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#E5DFD2] hover:text-[#C8965B] hover:bg-[#FAF7EF]/10 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#E5DFD2] hover:text-[#C8965B] hover:bg-[#FAF7EF]/10 transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Slider Dots Indicator (#23:3039) */}
            <div className="flex items-center gap-2.5 pt-2">
              <span className="w-6 h-2 rounded-full bg-[#AE5521] transition-all" />
              <span className="w-2 h-2 rounded-full bg-[#E5DFD2]/40" />
              <span className="w-2 h-2 rounded-full bg-[#E5DFD2]/40" />
              <span className="w-2 h-2 rounded-full bg-[#E5DFD2]/40" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. BENEFITS SECTION (#23:3093)
          ======================================================== */}
      <section className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <div className="w-full bg-[#1C160F] border border-[#61543C]/40 rounded-3xl p-6 sm:p-8 lg:px-12 lg:py-6 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#61543C]/25">
            {/* Feature 1: Fresh Ingredients (#26:297) */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0">
              <div className="w-12 h-12 rounded-2xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0 shadow-sm">
                <LeafIcon className="w-6 h-6 text-[#D9BB95]" />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#FAF7EF]">
                  Fresh Ingredients
                </h4>
                <p className="font-sans text-xs text-[#E5DFD2]/70">
                  100% Natural & Healthy
                </p>
              </div>
            </div>

            {/* Feature 2: Fast Delivery (#26:298) */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 lg:pl-8">
              <div className="w-12 h-12 rounded-2xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0 shadow-sm">
                <DeliveryTruckIcon className="w-6 h-6 text-[#D9BB95]" />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#FAF7EF]">
                  Fast Delivery
                </h4>
                <p className="font-sans text-xs text-[#E5DFD2]/70">
                  On Time, Every Time
                </p>
              </div>
            </div>

            {/* Feature 3: Best Quality (#26:299) */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 lg:pl-8">
              <div className="w-12 h-12 rounded-2xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheckIcon className="w-6 h-6 text-[#D9BB95]" />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#FAF7EF]">
                  Best Quality
                </h4>
                <p className="font-sans text-xs text-[#E5DFD2]/70">
                  Premium Taste Guaranteed
                </p>
              </div>
            </div>

            {/* Feature 4: Easy Payment (#26:300) */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 lg:pl-8">
              <div className="w-12 h-12 rounded-2xl bg-[#263F1B] border border-[#C8965B]/30 flex items-center justify-center shrink-0 shadow-sm">
                <CreditCardIcon className="w-6 h-6 text-[#D9BB95]" />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#FAF7EF]">
                  Easy Payment
                </h4>
                <p className="font-sans text-xs text-[#E5DFD2]/70">
                  Multiple Options
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. FOOD CATEGORIES SECTION (#23:3127)
          ======================================================== */}
      <section className="relative w-full py-20 lg:py-28 overflow-hidden bg-[#FBF8F1]">
        {/* Subtle Decorative Leaves and Spice Flecks (#23:3128) */}
        <DecorativeLeaf position="left" size="lg" className="-top-10 opacity-70" />
        <DecorativeLeaf position="right" size="lg" className="bottom-10 opacity-70" />
        <SpiceFlecks />

        <Container>
          {/* Section Header (#23:3143) */}
          <div className="relative text-center max-w-2xl mx-auto mb-16">
            {/* Overline with Dividers (#23:3144) */}
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#8F6B37]" />
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-[#8F6B37] uppercase">
                EXPLORE OUR MENU
              </span>
              <span className="w-8 h-px bg-[#8F6B37]" />
            </div>

            {/* Heading (#23:3148) */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#172012] mb-4">
              Food{" "}
              <span className="text-[#AE5521] italic font-serif">Categories</span>
            </h2>

            {/* Subtitle (#23:3149) */}
            <p className="font-sans text-sm sm:text-base text-[#61543C] max-w-lg mx-auto">
              Choose from a wide range of delicious cuisines prepared by our expert chefs.
            </p>

            {/* Handwriting Accent (#23:3141) */}
            <div className="hidden md:block absolute -right-24 top-0 rotate-12">
              <span className="font-handwriting text-3xl text-[#8B5E39] block leading-tight">
                Delicious
                <br />
                Choices ↗
              </span>
            </div>
          </div>

          {/* Categories Grid with Navigation (#26:188, #26:211, #26:219) */}
          <div className="relative">
            {/* Desktop Left/Right Navigation Buttons */}
            <div className="hidden lg:flex items-center justify-between absolute -left-5 -right-5 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
              <button
                type="button"
                onClick={handlePrevCategory}
                className="w-12 h-12 rounded-full bg-[#172012] text-[#FFFDF6] hover:bg-[#AE5521] shadow-lg flex items-center justify-center transition-all cursor-pointer pointer-events-auto active:scale-95"
                aria-label="Previous categories"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNextCategory}
                className="w-12 h-12 rounded-full bg-[#172012] text-[#FFFDF6] hover:bg-[#AE5521] shadow-lg flex items-center justify-center transition-all cursor-pointer pointer-events-auto active:scale-95"
                aria-label="Next categories"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
              {HOME_CATEGORIES.map((cat, idx) => {
                const isSelected = idx === activeCategoryIndex;
                return (
                  <Link
                    key={cat.id}
                    href={`/menu?category=${cat.slug}`}
                    className={`group relative flex flex-col items-center text-center p-5 rounded-[32px] transition-all duration-300 select-none ${
                      isSelected
                        ? "bg-[#FFFDF6] border-2 border-[#AE5521] shadow-savore-lg scale-105"
                        : "bg-[#FCFAF5] border border-[#61543C]/15 shadow-savore hover:border-[#C8965B] hover:shadow-savore-lg hover:-translate-y-1.5"
                    }`}
                  >
                    {/* Circular Image Frame (#26:215) */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-4 border-2 border-[#C8965B]/30 group-hover:border-[#AE5521] bg-[#EDE2CE]/40 shadow-inner transition-colors duration-300">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 96px, 112px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    </div>

                    {/* Category Name */}
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#172012] group-hover:text-[#AE5521] transition-colors mb-1">
                      {cat.name}
                    </h3>

                    {/* Item Count */}
                    <span className="font-sans text-xs text-[#83867C] font-semibold">
                      {cat.itemCount}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ========================================================
          4. SIGNATURE DISHES PREVIEW SECTION (#23:3198)
          ======================================================== */}
      <section className="relative w-full bg-[#0D0B08] text-[#FFFDF6] py-20 lg:py-24 overflow-hidden border-t border-[#61543C]/20">
        {/* Torn Paper Transition Edge (#23:3205) */}
        <div
          className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#FBF8F1] to-transparent opacity-20 pointer-events-none"
          aria-hidden="true"
        />

        <Container>
          {/* Section Header (#23:3206) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-[#C8965B] uppercase block mb-2">
                MADE WITH PASSION, SERVED WITH LOVE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFDF6]">
                Our Signature Dishes
              </h2>
            </div>

            <Button
              href="/menu"
              variant="gold"
              size="md"
              showArrow
              className="self-start md:self-auto"
            >
              Explore Full Menu
            </Button>
          </div>

          {/* Dish Photographs / Preview Banner Grid (#23:3199, #23:3202) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Preview Card */}
            <Link
              href="/menu"
              className="group relative rounded-3xl overflow-hidden border border-[#61543C]/30 bg-[#1C160F] p-6 sm:p-8 flex flex-col justify-end min-h-[320px] transition-all hover:border-[#C8965B]"
            >
              <Image
                src="/assets/dish_pizza.png"
                alt="Signature Artisanal Pizza"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0805] via-[#0A0805]/70 to-transparent" />

              <div className="relative z-10">
                <Badge variant="bestseller" size="sm" className="mb-2">
                  Chef&apos;s Signature
                </Badge>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFDF6] group-hover:text-[#D9BB95] transition-colors mb-2">
                  Paneer Tikka Stone-Baked Pizza
                </h3>
                <p className="text-xs text-[#E5DFD2]/75 max-w-md mb-4">
                  Slow-fermented artisan dough with charred paneer cubes, buffalo mozzarella, and sweet basil.
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8965B] group-hover:text-white transition-colors">
                  Order Now <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>

            {/* Right Preview Card */}
            <Link
              href="/menu"
              className="group relative rounded-3xl overflow-hidden border border-[#61543C]/30 bg-[#1C160F] p-6 sm:p-8 flex flex-col justify-end min-h-[320px] transition-all hover:border-[#C8965B]"
            >
              <Image
                src="/assets/category_chinese.png"
                alt="Chilli Garlic Noodles"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0805] via-[#0A0805]/70 to-transparent" />

              <div className="relative z-10">
                <Badge variant="terracotta" size="sm" className="mb-2">
                  Wok Special
                </Badge>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFDF6] group-hover:text-[#D9BB95] transition-colors mb-2">
                  Burnt Chilli Garlic Wok Noodles
                </h3>
                <p className="text-xs text-[#E5DFD2]/75 max-w-md mb-4">
                  Hand-pulled wok noodles tossed in fiery garlic reduction, baby greens, and toasted sesame.
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8965B] group-hover:text-white transition-colors">
                  Order Now <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </Container>
      </section>

      {/* ========================================================
          5. STORY MODAL DIALOG (#26:103)
          ======================================================== */}
      <Modal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        title="Our Culinary Story • Savoré"
        size="lg"
      >
        <div className="space-y-4 text-sm text-[#61543C] leading-relaxed">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#172012] mb-4">
            <Image
              src="/assets/restaurant_interior.png"
              alt="Savoré Restaurant Dining"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
              <span className="font-serif text-xl font-bold text-white">
                Handcrafted with passion since 2018
              </span>
            </div>
          </div>
          <p>
            Welcome to <strong className="text-[#172012]">Savoré Restaurant & Kitchen</strong>.
            Founded on the philosophy of farm-to-table integrity and culinary devotion, each dish is
            crafted in our single master kitchen using time-honored artisanal methods.
          </p>
          <p>
            From slow-fermented Neapolitan dough to fragrant slow-cooked Dum gravies, we believe food is
            an expression of art, heritage, and genuine hospitality.
          </p>
          <div className="flex justify-end pt-4 border-t border-[#61543C]/15">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setStoryModalOpen(false);
                window.location.href = "/menu";
              }}
            >
              Explore Our Menu
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}