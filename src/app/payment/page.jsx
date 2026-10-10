"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ChevronLeftIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons";

/* ── Inline SVG Icons matching Savoré Figma Design System ─────── */
function CheckIcon({ className = "w-4 h-4" }) {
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
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function UpiIcon({ className = "w-6 h-6" }) {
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
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
      <path d="m9 7 3-3 3 3" />
      <path d="M12 4v8" />
    </svg>
  );
}

function CashIcon({ className = "w-6 h-6" }) {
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
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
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

function MapPinSmallIcon({ className = "w-3.5 h-3.5" }) {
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

export default function PaymentPage() {
  const router = useRouter();
  const {
    items,
    invalidItems = [],
    hasInvalidItems = false,
    removeInvalidItems,
    subtotal,
    clearCart,
  } = useCart();

  // ONLY TWO allowed payment methods: "upi" or "cod" - Default to COD for working flow
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [selectedUpiApp, setSelectedUpiApp] = useState("gpay");
  const [customUpiId, setCustomUpiId] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Delivery info passed from checkout
  const [deliveryInfo, setDeliveryInfo] = useState({
    fullName: "Muskan Kumari",
    phoneNumber: "9876543210",
    address: "123, Ashok Nagar, Patna",
    pincode: "800020",
  });
  const [discountPercent, setDiscountPercent] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedInfo = sessionStorage.getItem("savore_delivery_info");
      if (savedInfo) {
        try {
          setDeliveryInfo(JSON.parse(savedInfo));
        } catch (e) {
          // ignore fallback
        }
      }
      const savedDiscount = sessionStorage.getItem("savore_discount");
      if (savedDiscount) {
        setDiscountPercent(parseInt(savedDiscount, 10) || 0);
      }
    }
  }, []);

  const deliveryFee = items.length > 0 ? 40 : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handlePlaceOrder = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (isPlacingOrder) return;

    setErrorMessage("");

    // Safe UPI check: UPI has no gateway yet, do not falsely claim success
    if (paymentMethod === "upi") {
      setErrorMessage(
        "Online UPI payment gateway integration is currently in progress. Please select Cash on Delivery (COD) to place your order."
      );
      return;
    }

    if (!items || items.length === 0) {
      setErrorMessage("Your cart is empty. Please add items to your cart before proceeding.");
      return;
    }

    if (hasInvalidItems) {
      setErrorMessage(
        `Your cart contains outdated items (${invalidItems.map((i) => `"${i.name}"`).join(", ")}). Please remove them before placing your order.`
      );
      return;
    }

    if (!deliveryInfo?.fullName || !deliveryInfo?.phoneNumber || !deliveryInfo?.address) {
      setErrorMessage("Delivery details are incomplete. Please return to Checkout to provide full details.");
      return;
    }

    setIsPlacingOrder(true);

    // Send only documented, customer-editable fields: items, deliveryInfo, paymentMethod
    // Never send client-calculated total, paymentStatus, orderStatus, timeline, or actor
    const orderPayload = {
      items: items.map((item) => ({
        foodId: item.foodId || item._id || item.id,
        quantity: item.quantity,
      })),
      deliveryInfo: {
        fullName: deliveryInfo.fullName.trim(),
        phoneNumber: deliveryInfo.phoneNumber.trim(),
        address: deliveryInfo.address.trim(),
        pincode: deliveryInfo.pincode ? deliveryInfo.pincode.trim() : "",
      },
      paymentMethod: "COD",
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (res.status === 401) {
          setErrorMessage("Please log in to place your order. Redirecting to login...");
          setTimeout(() => {
            router.push("/login");
          }, 1500);
          return;
        }
        setErrorMessage(data.message || "Failed to place order. Please try again.");
        setIsPlacingOrder(false);
        return;
      }

      // Clear cart and checkout sessions only after successful order creation
      if (clearCart) {
        clearCart();
      }
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("savore_delivery_info");
        sessionStorage.removeItem("savore_discount");
        sessionStorage.setItem("savore_last_order", JSON.stringify(data.order));
      }

      // Navigate to order-success only after backend confirmation
      router.push("/order-success?id=" + data.order.id);
    } catch (err) {
      console.error("Order placement error:", err);
      setErrorMessage("Network error. Please check your connection and try again.");
      setIsPlacingOrder(false);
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

      {/* Decorative Basil Accents */}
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
        className="hidden xl:block absolute right-4 top-[780px] pointer-events-none opacity-65 z-10"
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
        {/* HEADER & NAVIGATION                                   */}
        {/* ===================================================== */}
        <section className="relative mb-6 pt-2">
          {/* Back to Delivery link */}
          <Link
            href="/checkout"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#AB6D24] hover:text-[#884e12] transition-colors mb-2.5 group"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            <ChevronLeftIcon className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Delivery</span>
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <h1
                className="font-serif font-bold text-[#171E17] leading-tight mb-1"
                style={{ fontSize: "clamp(34px, 4.5vw, 56px)" }}
              >
                Payment{" "}
                <span className="text-[#AB6D24] italic font-normal">
                  Method
                </span>
              </h1>
              <p
                className="text-xs sm:text-sm text-[#858680]"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Choose how you would like to complete your order.
              </p>
            </div>

            {/* Handwritten Food Annotation */}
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
        {/* CHECKOUT STEPPER (STEP 2 ACTIVE)                      */}
        {/* ===================================================== */}
        <section className="mb-7">
          <div className="bg-[#FFFCF7] border border-[#EEE6D9] rounded-[16px] p-4 sm:p-5 shadow-xs">
            <div className="flex items-center justify-between max-w-[560px] mx-auto">

              {/* Step 1: Delivery (Completed ✓) */}
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="flex items-center w-full">
                  <div className="flex-1 invisible" />
                  <Link
                    href="/checkout"
                    className="w-8 h-8 rounded-full bg-[#284C2B] text-white font-bold text-xs flex items-center justify-center shadow-xs flex-shrink-0 hover:opacity-90 transition-opacity"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                    title="Edit delivery info"
                  >
                    <CheckIcon className="w-4 h-4" />
                  </Link>
                  <div className="flex-1 h-[2px] bg-[#284C2B]" />
                </div>
                <span
                  className="font-semibold text-xs text-[#284C2B]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Delivery ✓
                </span>
              </div>

              {/* Step 2: Payment (CURRENT ACTIVE) */}
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="flex items-center w-full">
                  <div className="flex-1 h-[2px] bg-[#284C2B]" />
                  <div
                    className="w-8 h-8 rounded-full bg-[#AB6D24] text-white font-bold text-xs flex items-center justify-center shadow-xs flex-shrink-0"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    2
                  </div>
                  <div className="flex-1 h-[2px] bg-[#E5E5E1]" />
                </div>
                <span
                  className="font-bold text-xs text-[#171E17]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Payment
                </span>
              </div>

              {/* Step 3: Confirm (Upcoming) */}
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
        {/* PAYMENT BODY: METHODS & ORDER SUMMARY                 */}
        {/* ===================================================== */}
        <div className="flex flex-col lg:flex-row gap-5 items-start mb-12">

          {/* ── LEFT: Payment Methods (ONLY UPI & Cash on Delivery) ─ */}
          <div className="w-full lg:w-[480px] flex-shrink-0 flex flex-col gap-4">
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs rounded-[18px] p-5 sm:p-6"
            >
              {/* Card Title */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#EEE6D9]">
                <div className="w-9 h-9 rounded-full bg-[#FFF1DD] text-[#AB6D24] flex items-center justify-center flex-shrink-0 border border-[#AB6D24]/20">
                  <UpiIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#171E17] leading-tight">
                    Select Payment Method
                  </h3>
                  <p
                    className="text-[11px] text-[#858680] leading-tight"
                    style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                  >
                    Fast, secure checkout powered by Savoré Kitchen
                  </p>
                </div>
              </div>

              {/* ONLY TWO PAYMENT OPTIONS */}
              <div className="space-y-3.5">

                {/* ── OPTION 1: UPI ───────────────────────────────── */}
                <div
                  onClick={() => setPaymentMethod("upi")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setPaymentMethod("upi");
                  }}
                  className={`rounded-[14px] border transition-all duration-200 cursor-pointer overflow-hidden ${
                    paymentMethod === "upi"
                      ? "border-[#AB6D24] bg-[#FFF8F0] shadow-xs ring-1 ring-[#AB6D24]/20"
                      : "border-[#E5E5E1] bg-[#FCFCFC] hover:border-[#AB6D24]/60 hover:bg-[#FFFDF9]"
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {/* Radio circle */}
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                            paymentMethod === "upi"
                              ? "border-[#AB6D24] bg-[#AB6D24]"
                              : "border-[#858680]/50 bg-white"
                          }`}
                        >
                          {paymentMethod === "upi" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>

                        {/* Title & Badge */}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4
                              className="font-bold text-sm text-[#171E17]"
                              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                            >
                              UPI (Instant Online Payment)
                            </h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#284C2B]/10 text-[#284C2B]">
                              Fastest
                            </span>
                          </div>
                          <p
                            className="text-[11px] text-[#858680] mt-0.5"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            Google Pay, PhonePe, Paytm, BHIM or any UPI ID
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-bold text-[#AB6D24]">
                        Zero Fee
                      </span>
                    </div>

                    {/* Sub-Selection for UPI when active */}
                    {paymentMethod === "upi" && (
                      <div className="mt-4 pt-3.5 border-t border-[#AB6D24]/15 space-y-3 animate-fade-in">
                        <div className="p-2.5 rounded-[8px] bg-[#FFF8E6] border border-[#F3E0B5] text-[11px] text-[#8C6218] leading-relaxed">
                          ℹ️ <strong>UPI Gateway Notice:</strong> Real-time online UPI payments are currently under integration. Please choose <strong>Cash on Delivery (COD)</strong> below to place your order.
                        </div>
                        <label
                          className="block text-[11px] font-bold text-[#171E17]"
                          style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                        >
                          Select Your UPI App:
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {[
                            { id: "gpay", label: "Google Pay" },
                            { id: "phonepe", label: "PhonePe" },
                            { id: "paytm", label: "Paytm" },
                            { id: "other", label: "Other UPI" },
                          ].map((app) => (
                            <button
                              key={app.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedUpiApp(app.id);
                              }}
                              className={`py-2 px-2.5 rounded-[8px] border text-xs font-bold text-center transition-all ${
                                selectedUpiApp === app.id
                                  ? "border-[#AB6D24] bg-white text-[#AB6D24] shadow-xs"
                                  : "border-[#E5E5E1] bg-white/70 text-[#171E17] hover:border-[#AB6D24]/40"
                              }`}
                              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                            >
                              {app.label}
                            </button>
                          ))}
                        </div>

                        {selectedUpiApp === "other" && (
                          <div className="mt-2.5" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="text"
                              value={customUpiId}
                              onChange={(e) => setCustomUpiId(e.target.value)}
                              placeholder="e.g. mobile@upi or username@okaxis"
                              className="w-full bg-white border border-[#E5E5E1] rounded-[8px] px-3 py-2 text-xs text-[#171E17] placeholder:text-[#858680]/60 focus:outline-none focus:border-[#AB6D24]"
                              style={{ height: "38px", fontFamily: "Arimo, Inter, sans-serif" }}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* ── OPTION 2: CASH ON DELIVERY (COD) ─────────────── */}
                <div
                  onClick={() => setPaymentMethod("cod")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setPaymentMethod("cod");
                  }}
                  className={`rounded-[14px] border transition-all duration-200 cursor-pointer overflow-hidden ${
                    paymentMethod === "cod"
                      ? "border-[#AB6D24] bg-[#FFF8F0] shadow-xs ring-1 ring-[#AB6D24]/20"
                      : "border-[#E5E5E1] bg-[#FCFCFC] hover:border-[#AB6D24]/60 hover:bg-[#FFFDF9]"
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {/* Radio circle */}
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                            paymentMethod === "cod"
                              ? "border-[#AB6D24] bg-[#AB6D24]"
                              : "border-[#858680]/50 bg-white"
                          }`}
                        >
                          {paymentMethod === "cod" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>

                        {/* Title & Badge */}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4
                              className="font-bold text-sm text-[#171E17]"
                              style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                            >
                              Cash on Delivery (COD)
                            </h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#AB6D24]/10 text-[#AB6D24]">
                              Doorstep
                            </span>
                          </div>
                          <p
                            className="text-[11px] text-[#858680] mt-0.5"
                            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                          >
                            Pay with cash or scan QR when your food arrives.
                          </p>
                        </div>
                      </div>

                      <CashIcon className="w-5 h-5 text-[#858680]" />
                    </div>

                    {/* Notice when COD active */}
                    {paymentMethod === "cod" && (
                      <div className="mt-3.5 pt-3 border-t border-[#AB6D24]/15 text-[11px] text-[#171E17] flex items-center gap-2 animate-fade-in">
                        <span className="text-[#AB6D24]">ℹ</span>
                        <span>
                          Please keep exact change of <strong>₹{total}</strong> ready at the time of delivery.
                        </span>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Security Trust Note */}
              <div className="mt-5 pt-4 border-t border-[#EEE6D9] flex items-center justify-between text-[10.5px] text-[#858680]">
                <div className="flex items-center gap-1.5">
                  <LockKeyholeIcon className="w-3.5 h-3.5 text-[#284C2B]" />
                  <span>256-Bit SSL Encrypted Mock Checkout</span>
                </div>
                <span className="text-[#284C2B] font-bold">100% Safe</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Order Summary & Place Order CTA ───────────── */}
          <div className="w-full lg:w-[320px] flex-shrink-0">
            <div
              className="bg-[#FFFCF7] border border-[#EEE6D9] shadow-xs rounded-[18px] p-4 sm:p-5 flex flex-col"
            >
              {/* Summary Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FFF1DD] text-[#AB6D24] flex items-center justify-center flex-shrink-0">
                    <ShoppingBagIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-[#171E17] leading-tight">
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

                <Link
                  href="/cart"
                  className="text-[11px] font-bold text-[#AB6D24] hover:text-[#884e12] transition-colors"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  Edit Cart
                </Link>
              </div>

              {/* Delivery Address Pill */}
              <div className="bg-[#F8F3E9] rounded-[10px] p-2.5 mb-4 border border-[#EEE6D9]">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-1.5">
                    <MapPinSmallIcon className="w-3.5 h-3.5 text-[#AB6D24] mt-0.5 flex-shrink-0" />
                    <div>
                      <p
                        className="font-bold text-[11px] text-[#171E17] leading-tight"
                        style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                      >
                        {deliveryInfo.fullName}
                      </p>
                      <p
                        className="text-[10px] text-[#858680] leading-tight mt-0.5 line-clamp-1"
                        style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                      >
                        {deliveryInfo.address}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/checkout"
                    className="text-[10px] font-bold text-[#AB6D24] hover:underline flex-shrink-0"
                  >
                    Change
                  </Link>
                </div>
              </div>

              {/* Items List */}
              <div className="divide-y divide-[#EEE6D9] mb-4">
                {items.map((item) => (
                  <div key={item.id} className="py-2 first:pt-0 last:pb-0 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0 pr-2">
                      <VegBadge />
                      <span className="font-bold text-[#171E17] truncate text-[11.5px]">
                        {item.name}
                      </span>
                      <span className="text-[10.5px] text-[#858680]">
                        × {item.quantity}
                      </span>
                    </div>
                    <span className="font-bold text-[#171E17] text-xs flex-shrink-0">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div
                className="space-y-2 text-xs text-[#858680] mb-4 pt-3 border-t border-[#EEE6D9]"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#171E17]">₹{subtotal}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-[#284C2B]">
                    <span>Discount ({discountPercent}%)</span>
                    <span className="font-bold">- ₹{discountAmount}</span>
                  </div>
                )}

                <div className="h-px bg-[#EEE6D9] my-2" />

                <div className="flex items-center justify-between text-[#171E17]">
                  <span className="font-bold text-sm">Amount to Pay</span>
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
              {hasInvalidItems && (
                <div className="mb-3.5 p-3 rounded-[10px] bg-[#FFF8E6] border border-[#F3E0B5] text-[#8C6218] text-xs animate-fade-in">
                  <div className="flex items-start gap-2">
                    <span className="flex-shrink-0 text-sm">⚠️</span>
                    <div>
                      <p className="font-bold">Outdated Cart Items Detected</p>
                      <p className="mt-0.5 text-[11px] leading-snug">
                        The following items have invalid IDs:{" "}
                        {invalidItems.map((i) => `"${i.name}" (${i.id})`).join(", ")}. Please remove them to proceed.
                      </p>
                    </div>
                  </div>
                  {removeInvalidItems && (
                    <button
                      type="button"
                      onClick={() => {
                        removeInvalidItems();
                        setErrorMessage("");
                      }}
                      className="mt-2.5 w-full py-1.5 px-3 rounded-[6px] bg-[#8C6218] text-white text-xs font-bold hover:bg-[#735011] transition-colors cursor-pointer"
                    >
                      Remove Outdated Items
                    </button>
                  )}
                </div>
              )}

              {/* Error Message Alert */}
              {errorMessage && (
                <div className="mb-3.5 p-3 rounded-[10px] bg-[#FEE2E2] border border-[#FECACA] text-[#991B1B] text-xs font-medium flex flex-col gap-2 animate-fade-in">
                  <div className="flex items-start gap-2">
                    <span className="flex-shrink-0 text-sm">⚠️</span>
                    <span className="leading-snug">{errorMessage}</span>
                  </div>
                  {(errorMessage.includes("Invalid food ID") || hasInvalidItems) && removeInvalidItems && (
                    <button
                      type="button"
                      onClick={() => {
                        removeInvalidItems();
                        setErrorMessage("");
                      }}
                      className="py-1 px-2.5 rounded-[6px] bg-[#991B1B] text-white text-[11px] font-bold hover:bg-[#7f1d1d] transition-colors self-start cursor-pointer"
                    >
                      Remove Outdated Items
                    </button>
                  )}
                </div>
              )}

              {/* Place Order CTA Button */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder || paymentMethod === "upi" || hasInvalidItems}
                className={`w-full h-11 rounded-[10px] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs select-none ${
                  paymentMethod === "upi" || hasInvalidItems
                    ? "bg-[#858680] cursor-not-allowed opacity-80"
                    : "bg-[#AB6D24] hover:bg-[#955A1C] active:scale-[0.99] disabled:opacity-70"
                }`}
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                {isPlacingOrder ? (
                  <span>Placing Your Order...</span>
                ) : hasInvalidItems ? (
                  <span>Remove Outdated Items to Place Order</span>
                ) : paymentMethod === "upi" ? (
                  <span>UPI Not Available (Select COD)</span>
                ) : (
                  <>
                    <CheckIcon className="w-3.5 h-3.5" />
                    <span>Place Order (Cash on Delivery)</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <div className="mt-3 text-center">
                <span className="text-[10px] text-[#858680]">
                  By placing order, you agree to Savoré Terms & Conditions
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
