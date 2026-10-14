"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";

/* ── Confetti & Botanical SVG Illustration (#132:2569) ───────── */
function SuccessIllustration() {
  return (
    <div className="relative w-[340px] h-[220px] sm:w-[480px] sm:h-[280px] lg:w-[520px] lg:h-[302px] flex items-center justify-center select-none pointer-events-none">
      {/* Radiating Confetti Dots & Rings */}
      <span className="absolute top-4 left-10 w-2.5 h-2.5 rounded-full bg-[#AE5521]/70 animate-pulse" />
      <span className="absolute top-12 left-20 w-3.5 h-3.5 rounded-full bg-[#C7A574]/80" />
      <span className="absolute bottom-10 left-14 w-2 h-2 rounded-full bg-[#45542E]/60" />
      <span className="absolute top-8 right-16 w-3 h-3 rounded-full bg-[#AE5521]/80" />
      <span className="absolute top-20 right-24 w-2 h-2 rounded-full bg-[#C7A574]/70 animate-pulse" />
      <span className="absolute bottom-14 right-16 w-3.5 h-3.5 rounded-full bg-[#45542E]/70" />

      {/* Confetti Rings */}
      <div className="absolute top-6 right-10 w-6 h-6 rounded-full border-2 border-[#C7A574]/60" />
      <div className="absolute bottom-8 left-8 w-8 h-8 rounded-full border-2 border-[#AE5521]/40" />

      {/* Botanical Leaves & Curls Around Badge */}
      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-16 h-20 opacity-80 rotate-[-18deg]">
        <Image
          src="/assets/leaf_decoration.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute -right-2 top-1/3 w-16 h-20 opacity-80 rotate-[28deg]">
        <Image
          src="/assets/floating_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Concentric Golden Halo */}
      <div className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#FAF5EC] border border-[#E8DBCA] shadow-inner" />
      <div className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-dashed border-[#C7A574]/50" />

      {/* Main Success Circle (#132:2587) */}
      <div className="relative w-20 h-20 sm:w-26 sm:h-26 rounded-full bg-[#45542E] border-4 border-[#FBF8F1] shadow-xl flex items-center justify-center">
        {/* Crisp White Checkmark (#132:2570) */}
        <svg
          className="w-10 h-10 sm:w-12 sm:h-12 text-[#FFFDF6]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    </div>
  );
}

/* ── Medallion Icon for Order Confirmation Card (#EL-8d3113be) ── */
function OrderMedallionIcon() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-[110px] lg:h-[110px] rounded-full bg-[#F5ECDD] border-2 border-[#C9A77C]/40 flex items-center justify-center flex-shrink-0 shadow-inner">
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shadow-xs">
        {/* Cloche / Kitchen Serving Hat Icon */}
        <svg
          className="w-8 h-8 sm:w-9 sm:h-9 text-[#45542E]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
          <path d="M4 14a8 8 0 0 1 16 0" />
          <path d="M2 18h20" />
          <path d="M20 18v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
        </svg>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  const [order, setOrder] = useState({
    orderId: "#ORD12345",
    date: "12 July 2026 | 12:30 PM",
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 299 },
      { name: "Pasta Alfredo", quantity: 1, price: 199 },
      { name: "Chocolate Brownie", quantity: 1, price: 180 },
    ],
    total: 718,
    paymentMethod: "UPI (Google Pay)",
    deliveryInfo: {
      fullName: "Muskan Kumari",
      address: "123, Ashok Nagar, Patna",
      phoneNumber: "9876543210",
    },
  });

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const orderIdParam = urlParams.get("id") || urlParams.get("orderId");

      if (orderIdParam) {
        // Fetch real order from backend API to display verified database data
        fetch(`/api/orders/${orderIdParam}`, { credentials: "include" })
          .then((res) => res.json())
          .then((data) => {
            if (data.success && data.order) {
              const o = data.order;
              const formattedDate = o.createdAt
                ? new Date(o.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }) +
                  " | " +
                  new Date(o.createdAt).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "Today";

              setOrder({
                orderId: o.orderId ? (o.orderId.startsWith("#") ? o.orderId : `#${o.orderId}`) : `#${o._id}`,
                date: formattedDate,
                items: (o.items || []).map((it) => ({
                  name: it.name,
                  quantity: it.quantity,
                  price: it.price,
                })),
                total: o.total,
                paymentMethod: o.paymentMethod === "COD" ? "Cash on Delivery" : o.paymentMethod,
                deliveryInfo: {
                  fullName: o.customerName || "Customer",
                  address: o.deliveryAddress || "",
                  phoneNumber: o.customerPhone || "",
                },
              });
              sessionStorage.setItem("savore_last_order", JSON.stringify(o));
              return;
            }
          })
          .catch((err) => {
            console.error("Failed to fetch verified order:", err);
          });
      }

      const savedOrder = sessionStorage.getItem("savore_last_order");
      if (savedOrder) {
        try {
          const parsed = JSON.parse(savedOrder);
          const formattedDate = parsed.createdAt
            ? new Date(parsed.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }) +
              " | " +
              new Date(parsed.createdAt).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
              })
            : parsed.date || "Today";

          // Justification: this is the sessionStorage fallback inside a mount-only
          // effect that also performs an async API fetch as its primary path.
          // A lazy useState initialiser cannot be used because the async fetch
          // result is unknown at render time. This fires exactly once.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setOrder((prev) => ({
            ...prev,
            orderId: parsed.orderId ? (parsed.orderId.startsWith("#") ? parsed.orderId : `#${parsed.orderId}`) : prev.orderId,
            date: formattedDate,
            items: parsed.items && parsed.items.length > 0 ? parsed.items : prev.items,
            total: parsed.total || prev.total,
            paymentMethod: parsed.paymentMethod === "COD" ? "Cash on Delivery" : (parsed.paymentMethod || prev.paymentMethod),
            deliveryInfo: {
              fullName: parsed.customerName || parsed.deliveryInfo?.fullName || prev.deliveryInfo.fullName,
              address: parsed.deliveryAddress || parsed.deliveryInfo?.address || prev.deliveryInfo.address,
              phoneNumber: parsed.customerPhone || parsed.deliveryInfo?.phoneNumber || prev.deliveryInfo.phoneNumber,
            },
          }));
        } catch (e) {
          // ignore fallback
        }
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF8F1] relative overflow-x-hidden selection:bg-[#C8965B]/20 flex flex-col justify-between">
      {/* ── Background Paper Texture Overlay (#132:2540) ──────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage: "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* ── Decorative Food Plates & Basil around margins ────── */}
      {/* Top Right Decorative Plate (#132:2517, 280x296) */}
      <div
        className="hidden xl:block absolute right-0 top-16 pointer-events-none opacity-85 z-10"
        style={{ width: "260px", height: "280px" }}
      >
        <Image
          src="/assets/dish_pizza.png"
          alt=""
          fill
          className="object-contain object-right-top"
        />
      </div>

      {/* Bottom Left Decorative Food Plate (#132:2518, 224x532) */}
      <div
        className="hidden xl:block absolute left-0 bottom-4 pointer-events-none opacity-80 z-10"
        style={{ width: "210px", height: "460px" }}
      >
        <Image
          src="/assets/category_banner.png"
          alt=""
          fill
          className="object-contain object-left-bottom"
        />
      </div>

      {/* Right side floating basil leaf (#132:2520, 108x126) */}
      <div
        className="hidden lg:block absolute right-12 top-[420px] pointer-events-none opacity-70 z-10"
        style={{ width: "90px", height: "110px" }}
      >
        <Image
          src="/assets/floating_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Main Content Container (Figma 1600px desktop frame centered) */}
      <div className="relative z-20 max-w-[1240px] mx-auto px-4 sm:px-8 pt-8 sm:pt-14 pb-20 flex-1 flex flex-col items-center">

        {/* ===================================================== */}
        {/* 1. SUCCESS HERO & ILLUSTRATION (#132:2568)            */}
        {/* ===================================================== */}
        <section className="flex flex-col items-center text-center mb-10 sm:mb-12">
          {/* Confetti & Botanical Icon (#132:2569) */}
          <SuccessIllustration />

          {/* Success Headline (#132:2589, Lora/Playfair Bold 61px) */}
          <h1
            className="font-serif font-bold text-[#172012] tracking-tight leading-tight mt-4 mb-3"
            style={{ fontSize: "clamp(34px, 5vw, 61px)", lineHeight: "1.2" }}
          >
            Order Placed{" "}
            <span className="text-[#AE5521]">
              Successfully!
            </span>
          </h1>

          {/* Subtitle (#132:2590, Arimo 26px, #83867C) */}
          <p
            className="text-[#83867C] font-normal max-w-[780px]"
            style={{
              fontSize: "clamp(16px, 2.2vw, 24px)",
              lineHeight: "1.4",
              fontFamily: "Arimo, Inter, sans-serif",
            }}
          >
            Your delicious food is on its way.
            <br className="hidden sm:inline" />
            {" "}You will receive a confirmation shortly.
          </p>
        </section>

        {/* ===================================================== */}
        {/* 2. ORDER CONFIRMATION CARD (#132:2591, 1000x178)      */}
        {/* ===================================================== */}
        <section className="w-full max-w-[1000px] mb-10 sm:mb-14">
          <div
            className="bg-[#FCFAF5] border-[1.5px] border-[#EDE2CE] shadow-md flex flex-col md:flex-row items-center justify-between p-6 sm:p-8 lg:p-9 gap-6"
            style={{ borderRadius: "30px" }}
          >
            {/* Left: Medallion & Order Notice */}
            <div className="flex items-center gap-5 sm:gap-6 flex-1 min-w-0">
              <OrderMedallionIcon />

              <div className="flex flex-col gap-1.5">
                <h3
                  className="font-serif font-bold text-[#172012] text-xl sm:text-2xl"
                  style={{ fontFamily: "Playfair Display, Lora, serif" }}
                >
                  Order Confirmed
                </h3>
                <p
                  className="text-xs sm:text-sm text-[#83867C] leading-relaxed max-w-[420px]"
                  style={{ fontFamily: "Arimo, Inter, sans-serif" }}
                >
                  We have received your order and started preparing it with love and care.
                </p>
              </div>
            </div>

            {/* Divider (Vertical on desktop, horizontal on mobile) */}
            <div className="hidden md:block w-[1.5px] h-20 bg-[#EDE2CE] flex-shrink-0" />
            <div className="md:hidden w-full h-[1.5px] bg-[#EDE2CE]" />

            {/* Right: Order ID & Date / Time */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1 px-2 sm:px-6 flex-shrink-0">
              <span
                className="text-xs font-semibold text-[#83867C] uppercase tracking-wider"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Order ID
              </span>
              <span
                className="font-serif font-bold text-[#172012] text-xl sm:text-2xl tracking-tight"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                {order.orderId}
              </span>
              <span
                className="text-xs text-[#83867C] mt-0.5"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                {order.date}
              </span>
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* 3. ACTIONS (#132:2609, 764x74, 40px gap)              */}
        {/* ===================================================== */}
        <section className="w-full max-w-[764px]">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10 w-full">

            {/* Primary Button: View Order (#132:2647, #45542E) */}
            <Link
              href="/orders"
              className="w-full sm:w-[362px] h-[64px] sm:h-[74px] rounded-[14px] bg-[#45542E] hover:bg-[#344023] active:scale-[0.98] text-[#FFFDF6] font-normal text-lg sm:text-xl flex items-center justify-center gap-4 transition-all shadow-md select-none"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              <span>View Order</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>

            {/* Secondary Button: Continue Shopping (#132:2652, #FBF5E9) */}
            <Link
              href="/menu"
              className="w-full sm:w-[362px] h-[64px] sm:h-[74px] rounded-[14px] bg-[#FBF5E9] hover:bg-[#f2e7d3] active:scale-[0.98] border-[1.5px] border-[#C9A77C] text-[#55361F] font-normal text-lg sm:text-xl flex items-center justify-center gap-4 transition-all shadow-xs select-none"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              <span>Continue Shopping</span>
              <ArrowRightIcon className="w-5 h-5 text-[#55361F]" />
            </Link>

          </div>
        </section>

      </div>

      {/* ===================================================== */}
      {/* 4. EXPANDABLE ORDER DETAILS MODAL (VIEW ORDER)        */}
      {/* ===================================================== */}
      {isDetailsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in">
          <div
            className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[24px] max-w-lg w-full p-6 sm:p-7 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsDetailsOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#EDE2CE]/50 hover:bg-[#EDE2CE] text-[#172012] flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-3 h-3 rounded-full bg-[#45542E]" />
              <h3 className="font-serif font-bold text-xl text-[#172012]">
                Order Details
              </h3>
            </div>

            <div className="space-y-4 text-xs text-[#83867C]">
              {/* Order Meta */}
              <div className="bg-white p-3.5 rounded-[12px] border border-[#EDE2CE] flex justify-between items-center">
                <div>
                  <span className="block text-[10px] text-[#83867C] uppercase">Order ID</span>
                  <span className="font-bold text-sm text-[#172012]">{order.orderId}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] text-[#83867C] uppercase">Placed On</span>
                  <span className="font-semibold text-xs text-[#172012]">{order.date}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="bg-white p-3.5 rounded-[12px] border border-[#EDE2CE]">
                <h4 className="font-bold text-xs text-[#172012] mb-2">Items Ordered:</h4>
                <div className="divide-y divide-[#EDE2CE]/60">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="py-2 flex justify-between items-center">
                      <span className="text-[#172012] font-medium">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-bold text-[#172012]">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery & Payment */}
              <div className="bg-white p-3.5 rounded-[12px] border border-[#EDE2CE] space-y-1.5">
                <div className="flex justify-between">
                  <span>Delivering to:</span>
                  <span className="font-semibold text-[#172012]">{order.deliveryInfo.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Address:</span>
                  <span className="font-semibold text-[#172012] text-right max-w-[240px]">
                    {order.deliveryInfo.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="font-semibold text-[#45542E]">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EDE2CE] text-sm">
                  <span className="font-bold text-[#172012]">Total Paid:</span>
                  <span className="font-bold text-[#172012]">₹{order.total}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#45542E] text-white text-xs font-bold hover:bg-[#344023] transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
