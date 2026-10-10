"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ChevronLeftIcon,
  ArrowRightIcon,
  HeartIcon,
} from "@/components/ui/Icons";

/* ── Inline SVG Icons matching Figma #63:4705 ────────────────── */
function TrashIcon({ className = "w-4 h-4" }) {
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
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}

function VegBadge() {
  return (
    <span
      className="inline-flex items-center justify-center w-3.5 h-3.5 border border-[#2D7A32] rounded-[3px] bg-white flex-shrink-0"
      title="Vegetarian"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A32]" />
    </span>
  );
}

function BadgePercentIcon({ className = "w-6 h-6" }) {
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
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
      <line x1="15" y1="15" x2="15.01" y2="15" strokeWidth="3" />
    </svg>
  );
}

function GiftIcon({ className = "w-7 h-7" }) {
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
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

function CreditCardIcon({ className = "w-4 h-4" }) {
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
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}

function TruckIcon({ className = "w-4 h-4" }) {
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
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function LeafBenefitIcon({ className = "w-4 h-4" }) {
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
      <path d="M11 20A7 7 0 0 1 4 13C4 6 11 3 20 3c0 9-3 16-9 17Z" />
      <path d="M4 21c3-3 7-7 10-10" />
    </svg>
  );
}

function RotateCcwIcon({ className = "w-4 h-4" }) {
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
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function ChevronRightSmall({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function HandwrittenArrow({ className = "w-14 h-8" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 65 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M62 4C52 14 36 26 12 28M12 28L22 21M12 28L18 32"
        stroke="#B07B51"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Recommendations Mock Data matching Figma #63:4904 ──────── */
const RECOMMENDATIONS = [
  {
    id: "rec-1",
    name: "Garlic Bread",
    price: 129,
    image: "/assets/category_snacks.png",
    category: "Snacks",
    slug: "garlic-bread",
  },
  {
    id: "rec-2",
    name: "French Fries",
    price: 149,
    image: "/assets/hero_food.png",
    category: "Snacks",
    slug: "french-fries",
  },
  {
    id: "rec-3",
    name: "Cold Coffee",
    price: 119,
    image: "/assets/dessert.png",
    category: "Beverages",
    slug: "cold-coffee",
  },
  {
    id: "rec-4",
    name: "Tiramisu",
    price: 199,
    image: "/assets/category_desserts.png",
    category: "Desserts",
    slug: "tiramisu",
  },
];

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    invalidItems = [],
    hasInvalidItems = false,
    removeInvalidItems,
    isDatabaseId,
    addToCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    favorites,
    toggleFavorite,
    isFavorite,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [addedRecId, setAddedRecId] = useState(null);

  const deliveryFee = items.length > 0 ? 40 : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply || couponCode).trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a coupon code");
      setCouponSuccess("");
      return;
    }
    if (code === "SAVORE20" || code === "WELCOME20" || code === "FIRST20") {
      setDiscountPercent(20);
      setCouponSuccess("20% discount applied successfully!");
      setCouponError("");
      setCouponCode(code);
    } else if (code === "SAVORE10") {
      setDiscountPercent(10);
      setCouponSuccess("10% discount applied successfully!");
      setCouponError("");
      setCouponCode(code);
    } else {
      setDiscountError("Invalid coupon code. Try SAVORE20");
      setCouponSuccess("");
    }
  };

  const handleAddRecommendation = (rec) => {
    addToCart(rec, 1);
    setAddedRecId(rec.id);
    setTimeout(() => setAddedRecId(null), 1800);
  };

  return (
    <div className="min-h-screen bg-[#F8F1E5] relative overflow-x-hidden selection:bg-[#C8965B]/20">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 z-0"
        style={{
          backgroundImage: "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Decorative Basil Leaves (#63:4902, #63:4903) */}
      <div
        className="hidden xl:block absolute left-0 top-[280px] pointer-events-none opacity-70 z-10"
        style={{ width: "47px", height: "113px" }}
      >
        <Image
          src="/assets/leaf_decoration.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div
        className="hidden xl:block absolute right-0 top-[520px] pointer-events-none opacity-70 z-10"
        style={{ width: "62px", height: "90px" }}
      >
        <Image
          src="/assets/decorative_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Main Container (Figma 800px standard content width) */}
      <div className="relative z-10 max-w-[840px] mx-auto px-4 sm:px-6 pt-6 pb-16">

        {/* ===================================================== */}
        {/* HEADER & INTRODUCTION (#63:4707)                      */}
        {/* ===================================================== */}
        <section className="relative mb-6 pt-2">
          {/* Continue Shopping button */}
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A15B27] hover:text-[#7f4216] transition-colors mb-3 group"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            <ChevronLeftIcon className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Continue Shopping</span>
          </Link>

          <div className="flex items-start justify-between relative">
            <div>
              {/* Title: My Cart (#63:4758, 73px Playfair Display Bold) */}
              <h1
                className="font-serif font-bold text-[#090D08] leading-tight mb-1"
                style={{ fontSize: "clamp(38px, 5vw, 68px)" }}
              >
                My{" "}
                <span className="text-[#A15B27] italic font-normal">
                  Cart
                </span>
              </h1>

              {/* Subtitle (#63:4759) */}
              <div
                className="flex items-center gap-2 text-xs sm:text-sm text-[#818078]"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                <span>Delicious choices, ready for you</span>
                <span className="text-[#DDA04D] text-sm">♥</span>
              </div>
            </div>

            {/* Handwritten Good Food Good Mood Accent & Arrow (#63:4762) */}
            <div className="hidden sm:flex flex-col items-center select-none pt-1 pr-4">
              <div
                className="font-handwriting text-[#A46D47] text-center leading-tight whitespace-pre"
                style={{ fontSize: "23px", lineHeight: "22px" }}
              >
                Good{"\n"}  Food{"\n"}Good Mood
              </div>
              <div className="mt-1 -ml-4 pointer-events-none">
                <HandwrittenArrow className="w-14 h-8" />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* MAIN CART LAYOUT (Two Columns on Desktop)              */}
        {/* ===================================================== */}
        <div className="flex flex-col lg:flex-row gap-5 items-start mb-12">

          {/* ── LEFT COLUMN: Cart Items & Coupon (466px in Figma) ── */}
          <div className="w-full lg:w-[486px] flex-shrink-0 flex flex-col gap-3.5">

            {/* Cart Items Card (#63:4767, bg #FFFCF7, rounded 15px) */}
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs"
              style={{ borderRadius: "15px", padding: "16px" }}
            >
              {hasInvalidItems && (
                <div className="mb-4 p-3.5 rounded-[12px] bg-[#FFF8E6] border border-[#F3E0B5] text-[#8C6218] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-in">
                  <div className="flex items-start gap-2.5">
                    <span className="text-base flex-shrink-0">⚠️</span>
                    <div className="text-xs">
                      <p className="font-bold">Outdated Item Detected in Cart</p>
                      <p className="mt-0.5 text-[#735011]">
                        Some dishes in your cart (e.g. {invalidItems.map((i) => `"${i.name}"`).join(", ")}) have outdated IDs. Please remove them and re-add from our menu to place your order.
                      </p>
                    </div>
                  </div>
                  {removeInvalidItems && (
                    <button
                      type="button"
                      onClick={removeInvalidItems}
                      className="px-3 py-1.5 rounded-[8px] bg-[#8C6218] text-white text-xs font-bold hover:bg-[#735011] transition-colors whitespace-nowrap self-end sm:self-auto cursor-pointer shadow-xs"
                    >
                      Remove Outdated Items
                    </button>
                  )}
                </div>
              )}

              {items.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F2E3] flex items-center justify-center text-[#A15B27]">
                    <svg
                      className="w-8 h-8"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#191C16] mb-1">
                    Your cart is empty
                  </h3>
                  <p className="text-xs text-[#818078] mb-5">
                    Explore our menu and add your favourite dishes.
                  </p>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4C593B] text-white text-xs font-semibold hover:bg-[#3b472c] transition-colors"
                  >
                    <span>Browse Menu</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#EEE6D9]">
                  {items.map((item) => {
                    const isItemInvalid = isDatabaseId && !isDatabaseId(item.foodId || item._id || item.id);
                    return (
                      <div
                        key={item.id}
                        className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3.5 sm:gap-4"
                      >
                        {/* Food image (#63:4770, rounded 10px) */}
                        <div
                          className="relative w-[74px] h-[74px] sm:w-[80px] sm:h-[80px] rounded-[10px] overflow-hidden bg-[#F7EAD6] flex-shrink-0"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 min-w-0">
                          {/* Name & Veg badge */}
                          <div className="flex items-center gap-1.5 mb-1">
                            <h3
                              className="font-bold text-[#191C16] text-sm leading-tight truncate"
                              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                            >
                              {item.name}
                            </h3>
                            <VegBadge />
                          </div>

                          {/* Description */}
                          <p
                            className="text-[11px] text-[#818078] leading-tight line-clamp-1 mb-2.5"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            {item.description || "Fresh handcrafted recipe with chef spices."}
                          </p>

                          {/* Outdated item indicator */}
                          {isItemInvalid && (
                            <div className="mb-2 flex items-center justify-between p-1.5 rounded-[6px] bg-[#FFF8E6] border border-[#F3E0B5] text-[10.5px] text-[#8C6218]">
                              <span>⚠️ Outdated item reference.</span>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="text-[#8C6218] font-bold underline hover:text-[#735011] ml-2 cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          )}

                        {/* Controls Row: Unit price, Qty Selector, Line total */}
                        <div className="flex items-center justify-between">
                          <span
                            className="text-xs font-semibold text-[#818078]"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            ₹{item.price}
                          </span>

                          {/* Quantity Selector (#63:5094, rounded 7px, border #EEE6D9) */}
                          <div
                            className="inline-flex items-center justify-between bg-[#FFFEFC] border border-[#EEE6D9] select-none"
                            style={{
                              width: "82px",
                              height: "28px",
                              borderRadius: "7px",
                              padding: "0 6px",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-xs font-bold text-[#191C16] w-5 h-full flex items-center justify-center hover:text-[#A15B27] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span
                              className="text-xs font-bold text-[#191C16] text-center"
                              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-xs font-bold text-[#191C16] w-5 h-full flex items-center justify-center hover:text-[#A15B27] transition-colors"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          {/* Line total price */}
                          <span
                            className="text-sm font-bold text-[#191C16]"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button (#63:5138, rounded 12px, hover #F2D5C1) */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 rounded-[12px] flex items-center justify-center text-[#818078] hover:text-[#A15B27] hover:bg-[#F2D5C1] transition-all flex-shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Coupon Panel (#63:4830, rounded 15px, bg #FFFCF7) */}
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs"
              style={{ borderRadius: "15px", padding: "12px" }}
            >
              <div
                className="bg-[#FBF2E6] flex flex-col gap-2.5"
                style={{ borderRadius: "12px", padding: "10px 12px" }}
              >
                {/* Coupon Header */}
                <div className="flex items-center gap-2 text-[#A15B27]">
                  <BadgePercentIcon className="w-5 h-5 flex-shrink-0" />
                  <span
                    className="font-bold text-xs text-[#191C16]"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Apply Coupon Code
                  </span>
                </div>

                {/* Coupon Inputs & Button */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value);
                      setCouponError("");
                    }}
                    placeholder="Enter coupon code (e.g. SAVORE20)"
                    className="flex-1 bg-white border border-[#EEE6D9] rounded-[8px] px-3 text-xs text-[#191C16] placeholder:text-[#818078]/70 focus:outline-none focus:border-[#A15B27]"
                    style={{ height: "38px", fontFamily: "Arimo, Inter, sans-serif" }}
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon()}
                    className="px-4 rounded-[8px] bg-[#4C593B] text-white text-xs font-bold hover:bg-[#3b472c] transition-colors flex items-center justify-center flex-shrink-0"
                    style={{ height: "38px", minWidth: "75px" }}
                  >
                    Apply
                  </button>
                </div>

                {/* Feedback status */}
                {couponSuccess && (
                  <p className="text-[11px] font-semibold text-[#2D7A32] flex items-center gap-1">
                    <span>✓</span> {couponSuccess}
                  </p>
                )}
                {couponError && (
                  <p className="text-[11px] font-semibold text-[#AE5521]">
                    {couponError}
                  </p>
                )}
              </div>
            </div>

          </div>

          {/* ── RIGHT COLUMN: Order Summary, Special Offer, Benefits ── */}
          <div className="w-full lg:w-[314px] flex flex-col gap-3.5">

            {/* Special Offer Card (#63:4844) */}
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs"
              style={{ borderRadius: "16px", padding: "8px" }}
            >
              <div
                className="bg-[#FFF1DD] flex items-center justify-between gap-2.5"
                style={{ borderRadius: "12px", padding: "9px 12px" }}
              >
                <div className="flex items-center gap-3">
                  <div className="text-[#A15B27] flex-shrink-0">
                    <GiftIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4
                      className="font-bold text-[#A15B27] text-xs leading-tight"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      Special Offer
                    </h4>
                    <p
                      className="text-[10px] text-[#818078] leading-tight"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      Get 20% off on your first order
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyCoupon("SAVORE20")}
                  title="Apply 20% off offer"
                  className="w-6 h-6 rounded-full bg-[#D99B3E] text-white flex items-center justify-center flex-shrink-0 hover:bg-[#c4872f] transition-colors"
                >
                  <ChevronRightSmall className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Order Summary Card (#63:4852, rounded 15px) */}
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs flex flex-col"
              style={{ borderRadius: "15px", padding: "18px" }}
            >
              {/* Title (#63:4853, Playfair Display Bold 21px) */}
              <h3
                className="font-serif font-bold text-[#191C16] mb-3.5"
                style={{ fontSize: "20px" }}
              >
                Order Summary
              </h3>

              {/* Amounts list */}
              <div
                className="space-y-2.5 text-xs text-[#818078] mb-3.5"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                <div className="flex items-center justify-between">
                  <span>Subtotal ({totalItemCount} {totalItemCount === 1 ? "item" : "items"})</span>
                  <span className="font-bold text-[#191C16]">₹{subtotal}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-[#2D7A32]">
                    <span>Discount ({discountPercent}%)</span>
                    <span className="font-bold">- ₹{discountAmount}</span>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="h-px bg-[#EEE6D9] mb-3.5" />

              {/* Total row (#63:4865) */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="font-bold text-base text-[#191C16]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Total
                </span>
                <div className="text-right">
                  <div
                    className="font-bold text-xl text-[#191C16] leading-tight"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    ₹{finalTotal}
                  </div>
                  <span
                    className="text-[10px] text-[#818078]"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Inclusive of all taxes
                  </span>
                </div>
              </div>

              {/* Proceed to Checkout CTA Button (#63:4870, #FFC461, rounded 8px) */}
              {hasInvalidItems ? (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={removeInvalidItems}
                    className="w-full h-12 rounded-[8px] bg-[#FFF8E6] border border-[#F3E0B5] text-[#8C6218] font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#FCEFD0] transition-colors shadow-xs cursor-pointer select-none"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    <span>⚠️ Remove Outdated Items to Proceed</span>
                  </button>
                  <p className="text-[10.5px] text-[#8C6218] text-center">
                    Cart contains outdated items. Please remove them before checkout.
                  </p>
                </div>
              ) : (
                <Link
                  href="/checkout"
                  className="w-full h-12 rounded-[8px] bg-[#FFC461] hover:bg-[#f5b64c] active:scale-[0.99] text-[#191C16] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs select-none"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              )}
            </div>

            {/* Order Benefits Card (#63:4874, rounded 18px, bg #F5F2E3) */}
            <div
              className="bg-[#F5F2E3] border border-[#EAE3D7] flex flex-col gap-2.5"
              style={{ borderRadius: "18px", padding: "12px 16px" }}
            >
              {[
                {
                  icon: <CreditCardIcon className="w-3.5 h-3.5 text-[#A15B27]" />,
                  title: "Secure Payment",
                  desc: "100% safe and secure",
                },
                {
                  icon: <TruckIcon className="w-3.5 h-3.5 text-[#A15B27]" />,
                  title: "Fast Delivery",
                  desc: "30-40 mins",
                },
                {
                  icon: <LeafBenefitIcon className="w-3.5 h-3.5 text-[#A15B27]" />,
                  title: "Freshly Prepared",
                  desc: "With high quality ingredients",
                },
                {
                  icon: <RotateCcwIcon className="w-3.5 h-3.5 text-[#A15B27]" />,
                  title: "Easy Returns",
                  desc: "Hassle free process",
                },
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/80 border border-[#EAE3D7] flex items-center justify-center flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div className="min-w-0">
                    <h5
                      className="font-bold text-[11px] text-[#191C16] leading-tight"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      {benefit.title}
                    </h5>
                    <p
                      className="text-[9.5px] text-[#818078] leading-tight"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* ===================================================== */}
        {/* RECOMMENDATIONS: YOU MIGHT ALSO LIKE (#63:4904)       */}
        {/* ===================================================== */}
        <section
          className="rounded-[18px] bg-white/45 border border-[#EEE6D9] p-5 sm:p-6 relative"
        >
          {/* Section Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2
                className="font-serif font-bold text-[#191C16]"
                style={{ fontSize: "21px" }}
              >
                You Might Also Like
              </h2>
              <p
                className="text-xs text-[#818078]"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Complete your meal with these favourites
              </p>
            </div>

            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A15B27] hover:text-[#7f4216] transition-colors"
              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
            >
              <span>View Menu</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {RECOMMENDATIONS.map((rec) => {
              const fav = isFavorite(rec.id);
              return (
                <div
                  key={rec.id}
                  className="bg-[#FFFCF7] border border-[#EEE6D9] rounded-[12px] overflow-hidden p-2 flex flex-col group hover:-translate-y-0.5 hover:shadow-sm transition-all"
                >
                  {/* Image container with favorite button */}
                  <div className="relative w-full h-[78px] rounded-[8px] overflow-hidden bg-[#F7EAD6] mb-2">
                    <Image
                      src={rec.image}
                      alt={rec.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="140px"
                    />

                    {/* Favorite Button */}
                    <button
                      type="button"
                      onClick={() => toggleFavorite(rec.id)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center hover:bg-white transition-colors shadow-xs"
                      aria-label="Wishlist"
                    >
                      <svg
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                        fill={fav ? "#A15B27" : "none"}
                        stroke={fav ? "#A15B27" : "currentColor"}
                        strokeWidth="2"
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </button>
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4
                        className="font-bold text-[#191C16] text-xs leading-tight truncate mb-0.5"
                        style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                      >
                        {rec.name}
                      </h4>
                      <span
                        className="text-xs font-bold text-[#191C16]"
                        style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                      >
                        ₹{rec.price}
                      </span>
                    </div>

                    {/* Add Button */}
                    <button
                      type="button"
                      onClick={() => handleAddRecommendation(rec)}
                      className={`mt-2 w-full py-1.5 rounded-[6px] text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                        addedRecId === rec.id
                          ? "bg-[#2D7A32] text-white"
                          : "bg-[#F5F2E3] text-[#A15B27] hover:bg-[#EAE3D7]"
                      }`}
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      <span>{addedRecId === rec.id ? "Added ✓" : "+ Add"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
