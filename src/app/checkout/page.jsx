"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ChevronLeftIcon,
  ArrowRightIcon,
  SearchIcon,
} from "@/components/ui/Icons";

/* ── Inline SVG Icons matching Figma #75:12677 ────────────────── */
function MapPinIcon({ className = "w-4 h-4" }) {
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
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function UserIcon({ className = "w-4 h-4" }) {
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
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }) {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className = "w-4 h-4" }) {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function BuildingIcon({ className = "w-4 h-4" }) {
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
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
    </svg>
  );
}

function HashIcon({ className = "w-4 h-4" }) {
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
      <line x1="4" x2="20" y1="9" y2="9" />
      <line x1="4" x2="20" y1="15" y2="15" />
      <line x1="10" x2="8" y1="3" y2="21" />
      <line x1="16" x2="14" y1="3" y2="21" />
    </svg>
  );
}

function ShoppingBagIcon({ className = "w-4 h-4" }) {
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
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function PencilIcon({ className = "w-3 h-3" }) {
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
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

function LockKeyholeIcon({ className = "w-4 h-4" }) {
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
      <circle cx="12" cy="16" r="1" />
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function TagIcon({ className = "w-3.5 h-3.5" }) {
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
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M7 7h.01" />
    </svg>
  );
}

function TruckIcon({ className = "w-3.5 h-3.5" }) {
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

function CartSummaryIcon({ className = "w-3.5 h-3.5" }) {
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
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  );
}

function WalletIcon({ className = "w-4 h-4" }) {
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
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  );
}

function HandwrittenFlourish({ className = "w-12 h-6" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 54 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 4C14 12 32 22 50 18M50 18L40 12M50 18L44 24"
        stroke="#B07B51"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VegBadge() {
  return (
    <span
      className="inline-flex items-center justify-center w-3 h-3 border border-[#2D7A32] rounded-[2.5px] bg-white flex-shrink-0"
      title="Vegetarian"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A32]" />
    </span>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    invalidItems = [],
    hasInvalidItems = false,
    removeInvalidItems,
    subtotal,
    updateQuantity,
  } = useCart();

  const [checkoutError, setCheckoutError] = useState("");

  // Form State with prefilled Figma defaults (#75:13947 to #75:13952)
  const [formData, setFormData] = useState({
    fullName: "Muskan Kumari",
    phoneNumber: "9876543210",
    email: "muskan@example.com",
    address: "123, Ashok Nagar, Patna",
    landmark: "Near Park",
    pincode: "800020",
  });

  const [formErrors, setFormErrors] = useState({});
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const deliveryFee = items.length > 0 ? 40 : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required";
    }
    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ""))) {
      errors.phoneNumber = "Enter a valid 10-digit number";
    }
    if (!formData.address.trim()) {
      errors.address = "Delivery address is required";
    }
    if (!formData.pincode.trim()) {
      errors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      errors.pincode = "Enter a valid 6-digit pincode";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply || couponCode).trim().toUpperCase();
    if (!code) return;
    if (code === "SAVORE20" || code === "WELCOME20") {
      setDiscountPercent(20);
      setCouponMessage("20% off applied!");
      setCouponCode(code);
    } else if (code === "SAVORE10") {
      setDiscountPercent(10);
      setCouponMessage("10% off applied!");
      setCouponCode(code);
    } else {
      setCouponMessage("Invalid code (try SAVORE20)");
    }
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    if (hasInvalidItems) {
      setCheckoutError(
        `Your cart contains outdated items (${invalidItems.map((i) => `"${i.name}"`).join(", ")}). Please remove them before continuing.`
      );
      return;
    }
    if (validateForm()) {
      setCheckoutError("");
      // Save delivery details to sessionStorage for the payment step
      if (typeof window !== "undefined") {
        sessionStorage.setItem("savore_delivery_info", JSON.stringify(formData));
        sessionStorage.setItem("savore_discount", discountPercent.toString());
      }
      router.push("/payment");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3E9] relative overflow-x-hidden selection:bg-[#C8965B]/20">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 z-0"
        style={{
          backgroundImage: "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Decorative Basil Accents (#75:12727, #75:12731) */}
      <div
        className="hidden xl:block absolute right-4 top-[220px] pointer-events-none opacity-70 z-10"
        style={{ width: "48px", height: "110px" }}
      >
        <Image
          src="/assets/floating_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div
        className="hidden xl:block absolute right-4 top-[1020px] pointer-events-none opacity-65 z-10"
        style={{ width: "48px", height: "140px" }}
      >
        <Image
          src="/assets/tomato_scene.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Main Container (Figma 800px standard content width) */}
      <div className="relative z-10 max-w-[840px] mx-auto px-4 sm:px-6 pt-6 pb-16">

        {/* ===================================================== */}
        {/* HEADER & INTRODUCTION (#75:12736)                     */}
        {/* ===================================================== */}
        <section className="relative mb-6 pt-2">
          {/* Back to Cart link (#75:13928) */}
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#AB6D24] hover:text-[#884e12] transition-colors mb-2.5 group"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            <ChevronLeftIcon className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Cart</span>
          </Link>

          <div className="flex items-start justify-between">
            <div>
              {/* Title (#75:12740, Playfair Display Bold) */}
              <h1
                className="font-serif font-bold text-[#171E17] leading-tight mb-1"
                style={{ fontSize: "clamp(34px, 4.5vw, 56px)" }}
              >
                Delivery{" "}
                <span className="text-[#AB6D24] italic font-normal">
                  Checkout
                </span>
              </h1>

              {/* Subtitle (#75:12741) */}
              <p
                className="text-xs sm:text-sm text-[#858680]"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Fast and reliable delivery right to your door.
              </p>
            </div>

            {/* Handwritten Food Annotation (#75:12733) */}
            <div className="hidden sm:flex flex-col items-center select-none pt-1 pr-3">
              <div
                className="font-handwriting text-[#AB6D24] text-center leading-tight whitespace-pre"
                style={{ fontSize: "21px", lineHeight: "20px" }}
              >
                Good{"\n"}  Food{"\n"}Good Mood
              </div>
              <div className="mt-1 pointer-events-none">
                <HandwrittenFlourish className="w-12 h-6" />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* CHECKOUT STEPPER (#75:13946, 3 STEPS)                 */}
        {/* ===================================================== */}
        <section className="mb-7">
          <div className="bg-[#FFFCF7] border border-[#EEE6D9] rounded-[16px] p-4 sm:p-5 shadow-xs">
            <div className="flex items-center justify-between max-w-[560px] mx-auto">

              {/* Step 1: Delivery (Active) */}
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="flex items-center w-full">
                  <div className="flex-1 invisible" />
                  <div
                    className="w-8 h-8 rounded-full bg-[#AB6D24] text-white font-bold text-xs flex items-center justify-center shadow-xs flex-shrink-0"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    1
                  </div>
                  <div className="flex-1 h-[2px] bg-[#AB6D24]/40" />
                </div>
                <span
                  className="font-bold text-xs text-[#171E17]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Delivery
                </span>
              </div>

              {/* Step 2: Payment (Next) */}
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="flex items-center w-full">
                  <div className="flex-1 h-[2px] bg-[#E5E5E1]" />
                  <div
                    className="w-8 h-8 rounded-full bg-[#FCFCFC] border border-[#E5E5E1] text-[#858680] font-bold text-xs flex items-center justify-center flex-shrink-0"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    2
                  </div>
                  <div className="flex-1 h-[2px] bg-[#E5E5E1]" />
                </div>
                <span
                  className="text-xs text-[#858680]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Payment
                </span>
              </div>

              {/* Step 3: Confirm (Final) */}
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="flex items-center w-full">
                  <div className="flex-1 h-[2px] bg-[#E5E5E1]" />
                  <div
                    className="w-8 h-8 rounded-full bg-[#FCFCFC] border border-[#E5E5E1] text-[#858680] font-bold text-xs flex items-center justify-center flex-shrink-0"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    3
                  </div>
                  <div className="flex-1 invisible" />
                </div>
                <span
                  className="text-xs text-[#858680]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Confirm Order
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* CHECKOUT BODY: FORM & ORDER SUMMARY                   */}
        {/* ===================================================== */}
        <div className="flex flex-col lg:flex-row gap-5 items-start mb-12">

          {/* ── LEFT: Delivery Information Card (#75:13953) ─────── */}
          <div className="w-full lg:w-[480px] flex-shrink-0">
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs rounded-[18px] p-5 sm:p-6"
            >
              {/* Heading */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-full bg-[#EFF2E6] text-[#284C2B] flex items-center justify-center flex-shrink-0 border border-[#284C2B]/15">
                  <MapPinIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3
                    className="font-serif font-bold text-base text-[#171E17] leading-tight"
                  >
                    Delivery Information
                  </h3>
                  <p
                    className="text-[11px] text-[#858680] leading-tight"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Enter your delivery address and contact details
                  </p>
                </div>
              </div>

              {/* Form Fields (#75:12771) */}
              <form onSubmit={handleContinueToPayment} className="space-y-3.5">
                {/* 1. Full Name */}
                <div>
                  <label
                    className="block text-[11px] font-bold text-[#171E17] mb-1"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-[#858680] pointer-events-none">
                      <UserIcon className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      placeholder="Muskan Kumari"
                      className={`w-full bg-[#FCFCFC] border rounded-[10px] pl-9 pr-3 py-2.5 text-xs text-[#171E17] placeholder:text-[#858680]/60 transition-colors focus:outline-none ${
                        formErrors.fullName
                          ? "border-red-500 ring-1 ring-red-500/20"
                          : "border-[#E5E5E1] focus:border-[#284C2B] focus:ring-1 focus:ring-[#284C2B]/20"
                      }`}
                      style={{ height: "42px", fontFamily: "Arimo, Inter, sans-serif" }}
                    />
                  </div>
                  {formErrors.fullName && (
                    <p className="mt-1 text-[10px] text-red-600">{formErrors.fullName}</p>
                  )}
                </div>

                {/* 2. Phone Number */}
                <div>
                  <label
                    className="block text-[11px] font-bold text-[#171E17] mb-1"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-[#858680] pointer-events-none">
                      <PhoneIcon className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                      placeholder="9876543210"
                      className={`w-full bg-[#FCFCFC] border rounded-[10px] pl-9 pr-3 py-2.5 text-xs text-[#171E17] placeholder:text-[#858680]/60 transition-colors focus:outline-none ${
                        formErrors.phoneNumber
                          ? "border-red-500 ring-1 ring-red-500/20"
                          : "border-[#E5E5E1] focus:border-[#284C2B] focus:ring-1 focus:ring-[#284C2B]/20"
                      }`}
                      style={{ height: "42px", fontFamily: "Arimo, Inter, sans-serif" }}
                    />
                  </div>
                  {formErrors.phoneNumber && (
                    <p className="mt-1 text-[10px] text-red-600">{formErrors.phoneNumber}</p>
                  )}
                </div>

                {/* 3. Email (Optional) */}
                <div>
                  <label
                    className="block text-[11px] font-bold text-[#171E17] mb-1"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Email <span className="text-[10px] font-normal text-[#858680]">(Optional)</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-[#858680] pointer-events-none">
                      <MailIcon className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="muskan@example.com"
                      className="w-full bg-[#FCFCFC] border border-[#E5E5E1] rounded-[10px] pl-9 pr-3 py-2.5 text-xs text-[#171E17] placeholder:text-[#858680]/60 transition-colors focus:outline-none focus:border-[#284C2B]"
                      style={{ height: "42px", fontFamily: "Arimo, Inter, sans-serif" }}
                    />
                  </div>
                </div>

                {/* 4. Delivery Address */}
                <div>
                  <label
                    className="block text-[11px] font-bold text-[#171E17] mb-1"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Delivery Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-[#858680] pointer-events-none">
                      <MapPinIcon className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="123, Ashok Nagar, Patna"
                      className={`w-full bg-[#FCFCFC] border rounded-[10px] pl-9 pr-3 py-2.5 text-xs text-[#171E17] placeholder:text-[#858680]/60 transition-colors focus:outline-none ${
                        formErrors.address
                          ? "border-red-500 ring-1 ring-red-500/20"
                          : "border-[#E5E5E1] focus:border-[#284C2B] focus:ring-1 focus:ring-[#284C2B]/20"
                      }`}
                      style={{ height: "42px", fontFamily: "Arimo, Inter, sans-serif" }}
                    />
                  </div>
                  {formErrors.address && (
                    <p className="mt-1 text-[10px] text-red-600">{formErrors.address}</p>
                  )}
                </div>

                {/* 5. Landmark & Pincode Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      className="block text-[11px] font-bold text-[#171E17] mb-1"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      Landmark <span className="text-[10px] font-normal text-[#858680]">(Optional)</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 text-[#858680] pointer-events-none">
                        <BuildingIcon className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={formData.landmark}
                        onChange={(e) => handleInputChange("landmark", e.target.value)}
                        placeholder="Near Park"
                        className="w-full bg-[#FCFCFC] border border-[#E5E5E1] rounded-[10px] pl-9 pr-3 py-2.5 text-xs text-[#171E17] placeholder:text-[#858680]/60 transition-colors focus:outline-none focus:border-[#284C2B]"
                        style={{ height: "42px", fontFamily: "Arimo, Inter, sans-serif" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-[11px] font-bold text-[#171E17] mb-1"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      Pincode <span className="text-red-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 text-[#858680] pointer-events-none">
                        <HashIcon className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => handleInputChange("pincode", e.target.value)}
                        placeholder="800020"
                        className={`w-full bg-[#FCFCFC] border rounded-[10px] pl-9 pr-3 py-2.5 text-xs text-[#171E17] placeholder:text-[#858680]/60 transition-colors focus:outline-none ${
                          formErrors.pincode
                            ? "border-red-500 ring-1 ring-red-500/20"
                            : "border-[#E5E5E1] focus:border-[#284C2B] focus:ring-1 focus:ring-[#284C2B]/20"
                        }`}
                        style={{ height: "42px", fontFamily: "Arimo, Inter, sans-serif" }}
                      />
                    </div>
                    {formErrors.pincode && (
                      <p className="mt-1 text-[10px] text-red-600">{formErrors.pincode}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 text-[10px] text-[#858680] flex items-center gap-1.5">
                  <span className="text-[#284C2B]">✓</span>
                  <span>Your details are safely stored for seamless checkout.</span>
                </div>
              </form>
            </div>
          </div>

          {/* ── RIGHT: Order Summary Card (#75:13963) ───────────── */}
          <div className="w-full lg:w-[320px] flex-shrink-0">
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs rounded-[18px] p-4 sm:p-5 flex flex-col"
            >
              {/* Header with Edit Cart link (#75:12812) */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FFF1DD] text-[#AB6D24] flex items-center justify-center flex-shrink-0">
                    <ShoppingBagIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3
                      className="font-serif font-bold text-sm text-[#171E17] leading-tight"
                    >
                      Order Summary
                    </h3>
                    <span
                      className="text-[10px] text-[#858680]"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      ({totalItemsCount} {totalItemsCount === 1 ? "item" : "items"})
                    </span>
                  </div>
                </div>

                {/* Edit Cart Button (#75:13954) */}
                <Link
                  href="/cart"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#AB6D24] hover:text-[#884e12] transition-colors"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  <PencilIcon className="w-3 h-3" />
                  <span>Edit Cart</span>
                </Link>
              </div>

              {/* Order Items List (#75:12821) */}
              <div className="divide-y divide-[#EEE6D9] mb-4">
                {items.length === 0 ? (
                  <p className="text-xs text-[#858680] py-4 text-center">
                    No items in cart.
                  </p>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-[8px] overflow-hidden bg-[#F7EAD6] flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 mb-0.5">
                          <h4
                            className="font-bold text-xs text-[#171E17] truncate leading-tight"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            {item.name}
                          </h4>
                          <VegBadge />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[#858680]">
                          {/* Quantity Selector inside Summary (#75:12847) */}
                          <div className="inline-flex items-center gap-1.5 bg-[#FCFCFC] border border-[#EEE6D9] rounded-[5px] px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-[10px] font-bold hover:text-[#AB6D24]"
                              aria-label="Decrease"
                            >
                              −
                            </button>
                            <span className="font-bold text-[10px] text-[#171E17]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-[10px] font-bold hover:text-[#AB6D24]"
                              aria-label="Increase"
                            >
                              +
                            </button>
                          </div>
                          <span
                            className="font-bold text-xs text-[#171E17]"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Coupon Panel (#75:13958, bg #EFF2E6) */}
              <div
                className="bg-[#EFF2E6] rounded-[10px] p-2.5 mb-4"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-[#284C2B]">
                    <TagIcon className="w-3 h-3" />
                    <span
                      className="font-bold text-[10.5px] text-[#171E17]"
                      style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    >
                      Coupon Code
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon("SAVORE20")}
                    className="text-[10px] font-bold text-[#284C2B] hover:underline"
                  >
                    View Offers →
                  </button>
                </div>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="SAVORE20"
                    className="flex-1 bg-white border border-[#ECE7DF] rounded-[6px] px-2.5 text-[11px] text-[#171E17] focus:outline-none focus:border-[#284C2B]"
                    style={{ height: "32px", fontFamily: "Arimo, Inter, sans-serif" }}
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyCoupon()}
                    className="px-3 rounded-[6px] bg-[#284C2B] text-white text-[11px] font-bold hover:bg-[#1f3a21] transition-colors"
                    style={{ height: "32px" }}
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className="mt-1 text-[10px] font-semibold text-[#284C2B]">
                    {couponMessage}
                  </p>
                )}
              </div>

              {/* Order Totals (#75:12929) */}
              <div
                className="space-y-2 text-xs text-[#858680] mb-4"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <CartSummaryIcon className="w-3.5 h-3.5 text-[#858680]" />
                    <span>Subtotal</span>
                  </div>
                  <span className="font-bold text-[#171E17]">₹{subtotal}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <TruckIcon className="w-3.5 h-3.5 text-[#858680]" />
                    <span>Delivery Fee</span>
                  </div>
                  <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-[#284C2B]">
                    <div className="flex items-center gap-1.5">
                      <TagIcon className="w-3.5 h-3.5" />
                      <span>Discount ({discountPercent}%)</span>
                    </div>
                    <span className="font-bold">- ₹{discountAmount}</span>
                  </div>
                )}

                <div className="h-px bg-[#EEE6D9] my-2" />

                <div className="flex items-center justify-between text-[#171E17]">
                  <div className="flex items-center gap-1.5">
                    <WalletIcon className="w-4 h-4 text-[#AB6D24]" />
                    <span className="font-bold text-sm">Total</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg leading-tight">
                      ₹{total}
                    </div>
                    <span className="text-[9.5px] text-[#858680] block">
                      Inclusive of all taxes
                    </span>
                  </div>
                </div>
              </div>

              {/* Outdated Items Alert Banner */}
              {checkoutError && (
                <div className="mb-3.5 p-3 rounded-[10px] bg-[#FFF8E6] border border-[#F3E0B5] text-[#8C6218] text-xs animate-fade-in">
                  <div className="flex items-start gap-2">
                    <span className="flex-shrink-0 text-sm">⚠️</span>
                    <p className="leading-snug font-medium">{checkoutError}</p>
                  </div>
                  {hasInvalidItems && removeInvalidItems && (
                    <button
                      type="button"
                      onClick={() => {
                        removeInvalidItems();
                        setCheckoutError("");
                      }}
                      className="mt-2.5 w-full py-1.5 px-3 rounded-[6px] bg-[#8C6218] text-white text-xs font-bold hover:bg-[#735011] transition-colors cursor-pointer"
                    >
                      Remove Outdated Items
                    </button>
                  )}
                </div>
              )}

              {/* Continue to Payment CTA (#75:13962, bg #AB6D24) */}
              <button
                type="button"
                onClick={handleContinueToPayment}
                className="w-full h-11 rounded-[10px] bg-[#AB6D24] hover:bg-[#955A1C] active:scale-[0.99] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs select-none"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                <LockKeyholeIcon className="w-3.5 h-3.5" />
                <span>Continue to Payment</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>

              <div className="mt-3 text-center">
                <span className="text-[10px] text-[#858680] inline-flex items-center gap-1">
                  <span>🔒</span> Safe and encrypted 256-bit payment
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
