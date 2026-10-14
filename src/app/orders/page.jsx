"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CloseIcon,
  SearchIcon,
  ChevronLeftIcon,
} from "@/components/ui/Icons";

/* ── Inline SVG Icons for Sidebar & Cards ─────────────────────── */
function UserIcon({ className = "w-5 h-5" }) {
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

function PackageIcon({ className = "w-5 h-5" }) {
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
      <path d="m16.5 9.4-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function MapPinIcon({ className = "w-5 h-5" }) {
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

function CreditCardIcon({ className = "w-5 h-5" }) {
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
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function SettingsIcon({ className = "w-5 h-5" }) {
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
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function ClockIcon({ className = "w-4 h-4" }) {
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
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function CheckCircleIcon({ className = "w-4 h-4" }) {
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
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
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
      <path d="M10 17h4V5H2v12h3" />
      <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" />
      <circle cx="7.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  );
}

function XCircleIcon({ className = "w-4 h-4" }) {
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
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

/* ── Initial Mock Orders Data ─────────────────────────────────── */
const INITIAL_ORDERS = [
  {
    id: "ORD12345",
    date: "12 July 2026",
    time: "12:30 PM",
    status: "Ordered",
    paymentMethod: "UPI (Google Pay)",
    deliveryAddress: "123, Ashok Nagar, Patna - 800020",
    customerName: "Muskan Kumari",
    customerPhone: "+91 98765 43210",
    subtotal: 678,
    deliveryFee: 40,
    discount: 0,
    total: 718,
    items: [
      {
        id: "margherita-pizza",
        name: "Margherita Pizza",
        price: 299,
        quantity: 1,
        image: "/assets/dish_pizza.png",
      },
      {
        id: "pasta-alfredo",
        name: "Pasta Alfredo",
        price: 199,
        quantity: 1,
        image: "/assets/dish_details.png",
      },
      {
        id: "chocolate-brownie",
        name: "Chocolate Brownie",
        price: 180,
        quantity: 1,
        image: "/assets/dessert.png",
      },
    ],
  },
  {
    id: "ORD12344",
    date: "10 July 2026",
    time: "08:15 PM",
    status: "On Delivery",
    paymentMethod: "Cash on Delivery (COD)",
    deliveryAddress: "123, Ashok Nagar, Patna - 800020",
    customerName: "Muskan Kumari",
    customerPhone: "+91 98765 43210",
    subtotal: 678,
    deliveryFee: 40,
    discount: 0,
    total: 718,
    items: [
      {
        id: "chilli-garlic-noodles",
        name: "Chilli Garlic Noodles",
        price: 249,
        quantity: 2,
        image: "/assets/category_chinese.png",
      },
      {
        id: "chocolate-brownie",
        name: "Chocolate Brownie",
        price: 180,
        quantity: 1,
        image: "/assets/dessert.png",
      },
    ],
  },
  {
    id: "ORD12340",
    date: "05 July 2026",
    time: "01:45 PM",
    status: "Delivered",
    paymentMethod: "UPI (Google Pay)",
    deliveryAddress: "Flat 4B, Silver Heights, Kankarbagh, Patna",
    customerName: "Muskan Kumari",
    customerPhone: "+91 98765 43210",
    subtotal: 598,
    deliveryFee: 40,
    discount: 0,
    total: 638,
    items: [
      {
        id: "margherita-pizza",
        name: "Margherita Pizza",
        price: 299,
        quantity: 2,
        image: "/assets/dish_pizza.png",
      },
    ],
  },
  {
    id: "ORD12338",
    date: "28 June 2026",
    time: "07:10 PM",
    status: "Delivered",
    paymentMethod: "Cash on Delivery (COD)",
    deliveryAddress: "123, Ashok Nagar, Patna - 800020",
    customerName: "Muskan Kumari",
    customerPhone: "+91 98765 43210",
    subtotal: 448,
    deliveryFee: 40,
    discount: 0,
    total: 488,
    items: [
      {
        id: "pasta-alfredo",
        name: "Pasta Alfredo",
        price: 199,
        quantity: 1,
        image: "/assets/dish_details.png",
      },
      {
        id: "chilli-garlic-noodles",
        name: "Chilli Garlic Noodles",
        price: 249,
        quantity: 1,
        image: "/assets/category_chinese.png",
      },
    ],
  },
  {
    id: "ORD12335",
    date: "15 June 2026",
    time: "02:00 PM",
    status: "Cancelled",
    paymentMethod: "UPI (Google Pay)",
    deliveryAddress: "123, Ashok Nagar, Patna - 800020",
    customerName: "Muskan Kumari",
    customerPhone: "+91 98765 43210",
    subtotal: 360,
    deliveryFee: 40,
    discount: 0,
    total: 400,
    items: [
      {
        id: "chocolate-brownie",
        name: "Chocolate Brownie",
        price: 180,
        quantity: 2,
        image: "/assets/dessert.png",
      },
    ],
  },
];

/* ── Status Badge Component ───────────────────────────────────── */
function StatusBadge({ status }) {
  switch (status) {
    case "Ordered":
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
          <ClockIcon className="w-3.5 h-3.5" />
          <span>Ordered</span>
        </span>
      );
    case "On Delivery":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]">
          <TruckIcon className="w-3.5 h-3.5" />
          <span>On Delivery</span>
        </span>
      );
    case "Delivered":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]">
          <CheckCircleIcon className="w-3.5 h-3.5" />
          <span>Delivered</span>
        </span>
      );
    case "Cancelled":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]">
          <XCircleIcon className="w-3.5 h-3.5" />
          <span>Cancelled</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
          {status}
        </span>
      );
  }
}

export default function MyOrdersPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeTab, setActiveTab] = useState("All Orders");
  const [activeSidebar, setActiveSidebar] = useState("My Orders");
  const [viewingOrder, setViewingOrder] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  /* Sync with sessionStorage if the user just placed an order */
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("savore_last_order");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.orderId) {
            // Justification: merging a just-placed order from sessionStorage into
            // the orders list on mount. The functional updater form (prev => ...)
            // is required to check for duplicates, which makes a lazy useState
            // initialiser impossible. This effect fires exactly once on mount.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setOrders((prev) => {
              // Avoid duplicate insertion
              if (prev.some((o) => o.id === parsed.orderId)) {
                return prev;
              }
              const newOrder = {
                id: parsed.orderId,
                date: parsed.date || "Today",
                time: "12:30 PM",
                status: "Ordered",
                paymentMethod: parsed.paymentMethod || "UPI (Google Pay)",
                deliveryAddress:
                  parsed.deliveryInfo?.address ||
                  "123, Ashok Nagar, Patna - 800020",
                customerName: parsed.deliveryInfo?.fullName || "Muskan Kumari",
                customerPhone:
                  parsed.deliveryInfo?.phoneNumber || "+91 98765 43210",
                subtotal: parsed.total ? parsed.total - 40 : 678,
                deliveryFee: 40,
                discount: 0,
                total: parsed.total || 718,
                items:
                  parsed.items && parsed.items.length > 0
                    ? parsed.items.map((it) => ({
                        id: it.id || it.name.toLowerCase().replace(/\s+/g, "-"),
                        name: it.name,
                        price: it.price,
                        quantity: it.quantity,
                        image: it.image || "/assets/dish_pizza.png",
                      }))
                    : [
                        {
                          id: "margherita-pizza",
                          name: "Margherita Pizza",
                          price: 299,
                          quantity: 1,
                          image: "/assets/dish_pizza.png",
                        },
                      ],
              };
              return [newOrder, ...prev];
            });
          }
        } catch (e) {
          // fallback silent
        }
      }
    }
  }, []);

  /* Filter items according to active tab */
  const filteredOrders = orders.filter((order) => {
    if (activeTab === "All Orders") return true;
    if (activeTab === "Pending" || activeTab === "Ordered")
      return order.status === "Ordered" || order.status === "Pending";
    if (activeTab === "On Delivery") return order.status === "On Delivery";
    if (activeTab === "Delivered") return order.status === "Delivered";
    if (activeTab === "Cancelled") return order.status === "Cancelled";
    return true;
  });

  /* Count helper */
  const getTabCount = (tabName) => {
    if (tabName === "All Orders") return orders.length;
    if (tabName === "Pending")
      return orders.filter(
        (o) => o.status === "Ordered" || o.status === "Pending"
      ).length;
    if (tabName === "On Delivery")
      return orders.filter((o) => o.status === "On Delivery").length;
    if (tabName === "Delivered")
      return orders.filter((o) => o.status === "Delivered").length;
    if (tabName === "Cancelled")
      return orders.filter((o) => o.status === "Cancelled").length;
    return 0;
  };

  /* Cancel order handler (Frontend mock only) */
  const handleCancelConfirm = () => {
    if (!cancellingOrder) return;
    setOrders((prev) =>
      prev.map((order) =>
        order.id === cancellingOrder.id
          ? { ...order, status: "Cancelled" }
          : order
      )
    );
    setToastMessage(`Order #${cancellingOrder.id} has been cancelled.`);
    setCancellingOrder(null);
    setTimeout(() => setToastMessage(""), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] relative selection:bg-[#C8965B]/20 pb-20">
      {/* ── Background Paper Texture Overlay ───────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 z-0"
        style={{
          backgroundImage:
            "url('/assets/photo_free_paper_texture_425378.png')",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Decorative leaf top-right */}
      <div className="hidden xl:block absolute right-6 top-28 pointer-events-none opacity-60 z-10 w-24 h-28">
        <Image
          src="/assets/floating_basil.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* ── Toast notification banner ──────────────────────────── */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-[#172012] text-[#FFFDF6] px-5 py-3 rounded-[12px] shadow-xl text-sm flex items-center gap-3 border border-[#C9A77C]/40 animate-fade-in">
          <CheckCircleIcon className="w-5 h-5 text-[#C9A77C]" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage("")}
            className="text-[#83867C] hover:text-white ml-2"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── Main Container ─────────────────────────────────────── */}
      <div className="relative z-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Page Breadcrumb & Title */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#83867C] mb-2 font-sans">
            <Link href="/" className="hover:text-[#45542E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#172012] font-semibold">Account</span>
            <span>/</span>
            <span className="text-[#AE5521] font-semibold">My Orders</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1
                className="font-serif font-bold text-[#172012] text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-tight"
                style={{ fontFamily: "Playfair Display, Lora, serif" }}
              >
                My <span className="text-[#AE5521]">Orders</span>
              </h1>
              <p
                className="text-[#83867C] text-sm sm:text-base mt-1"
                style={{ fontFamily: "Arimo, Inter, sans-serif" }}
              >
                Track your active culinary deliveries and revisit past favorites.
              </p>
            </div>

            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#45542E] hover:bg-[#344023] text-white text-xs sm:text-sm font-medium transition-all shadow-xs self-start sm:self-auto"
            >
              <span>Explore Menu</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* ── Layout Grid: Account Sidebar + Orders Content ───── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* =================================================== */}
          {/* 1. ACCOUNT SIDEBAR NAVIGATION                       */}
          {/* =================================================== */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
            {/* User Profile Summary Card */}
            <div className="bg-[#FCFAF5] border-[1.5px] border-[#EDE2CE] rounded-[24px] p-6 shadow-xs flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#45542E] text-[#FFFDF6] flex items-center justify-center font-serif text-xl font-bold flex-shrink-0 shadow-xs border-2 border-[#FAF5EC]">
                MK
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif font-bold text-[#172012] text-base truncate">
                  Muskan Kumari
                </h3>
                <p className="text-xs text-[#83867C] truncate">
                  muskan@example.com
                </p>
                <span className="inline-block mt-1 text-[11px] font-semibold text-[#45542E] bg-[#EFF2E6] px-2 py-0.5 rounded-full">
                  Foodie Member
                </span>
              </div>
            </div>

            {/* Sidebar Navigation Links */}
            <div className="bg-[#FCFAF5] border-[1.5px] border-[#EDE2CE] rounded-[24px] p-3 shadow-xs">
              <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-1 lg:pb-0">
                {/* My Profile */}
                <button
                  type="button"
                  onClick={() => setActiveSidebar("My Profile")}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-[14px] text-xs sm:text-sm font-medium transition-all whitespace-nowrap w-full text-left ${
                    activeSidebar === "My Profile"
                      ? "bg-[#FAF5E9] text-[#AE5521] font-semibold"
                      : "text-[#55361F] hover:bg-[#FAF5E9]/60 hover:text-[#172012]"
                  }`}
                >
                  <UserIcon className="w-4 h-4 text-[#83867C]" />
                  <span>My Profile</span>
                </button>

                {/* My Orders (Active) */}
                <button
                  type="button"
                  onClick={() => setActiveSidebar("My Orders")}
                  className={`flex items-center justify-between px-4 py-3 rounded-[14px] text-xs sm:text-sm font-medium transition-all whitespace-nowrap w-full text-left ${
                    activeSidebar === "My Orders"
                      ? "bg-[#45542E] text-[#FFFDF6] shadow-sm font-semibold"
                      : "text-[#55361F] hover:bg-[#FAF5E9]/60 hover:text-[#172012]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <PackageIcon
                      className={`w-4 h-4 ${
                        activeSidebar === "My Orders"
                          ? "text-[#FFFDF6]"
                          : "text-[#83867C]"
                      }`}
                    />
                    <span>My Orders</span>
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      activeSidebar === "My Orders"
                        ? "bg-[#C8965B] text-white"
                        : "bg-[#EDE2CE] text-[#55361F]"
                    }`}
                  >
                    {orders.length}
                  </span>
                </button>

                {/* Addresses */}
                <button
                  type="button"
                  onClick={() => setActiveSidebar("Addresses")}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-[14px] text-xs sm:text-sm font-medium transition-all whitespace-nowrap w-full text-left ${
                    activeSidebar === "Addresses"
                      ? "bg-[#FAF5E9] text-[#AE5521] font-semibold"
                      : "text-[#55361F] hover:bg-[#FAF5E9]/60 hover:text-[#172012]"
                  }`}
                >
                  <MapPinIcon className="w-4 h-4 text-[#83867C]" />
                  <span>Addresses</span>
                </button>

                {/* Payment Methods */}
                <button
                  type="button"
                  onClick={() => setActiveSidebar("Payment Methods")}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-[14px] text-xs sm:text-sm font-medium transition-all whitespace-nowrap w-full text-left ${
                    activeSidebar === "Payment Methods"
                      ? "bg-[#FAF5E9] text-[#AE5521] font-semibold"
                      : "text-[#55361F] hover:bg-[#FAF5E9]/60 hover:text-[#172012]"
                  }`}
                >
                  <CreditCardIcon className="w-4 h-4 text-[#83867C]" />
                  <span>Payment Methods</span>
                </button>

                {/* Settings */}
                <button
                  type="button"
                  onClick={() => setActiveSidebar("Settings")}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-[14px] text-xs sm:text-sm font-medium transition-all whitespace-nowrap w-full text-left ${
                    activeSidebar === "Settings"
                      ? "bg-[#FAF5E9] text-[#AE5521] font-semibold"
                      : "text-[#55361F] hover:bg-[#FAF5E9]/60 hover:text-[#172012]"
                  }`}
                >
                  <SettingsIcon className="w-4 h-4 text-[#83867C]" />
                  <span>Settings</span>
                </button>
              </nav>
            </div>

            {/* Support Assistance Card */}
            <div className="bg-[#FAF5E9] border border-[#E8DBCA] rounded-[20px] p-5 hidden lg:block">
              <h4 className="font-serif font-bold text-[#172012] text-sm mb-1">
                Need Help with an Order?
              </h4>
              <p className="text-xs text-[#83867C] leading-relaxed mb-3">
                Our culinary support team is here to help with any questions or delivery updates.
              </p>
              <a
                href="tel:+919876543210"
                className="text-xs font-semibold text-[#45542E] hover:underline inline-flex items-center gap-1.5"
              >
                <span>Call Kitchen Desk</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>

          {/* =================================================== */}
          {/* 2. MAIN ORDERS CONTENT AREA                         */}
          {/* =================================================== */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* ── Order Status Filter Tabs ─────────────────────── */}
            <div className="bg-[#FCFAF5] border-[1.5px] border-[#EDE2CE] rounded-[20px] p-2.5 shadow-xs overflow-x-auto scrollbar-none">
              <div className="flex items-center gap-2 min-w-max">
                {[
                  "All Orders",
                  "Pending",
                  "On Delivery",
                  "Delivered",
                  "Cancelled",
                ].map((tab) => {
                  const count = getTabCount(tab);
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all select-none ${
                        isActive
                          ? "bg-[#45542E] text-[#FFFDF6] shadow-xs"
                          : "bg-transparent text-[#55361F] hover:bg-[#FAF5E9] hover:text-[#172012]"
                      }`}
                    >
                      <span>{tab}</span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-[#C8965B] text-white"
                            : "bg-[#EDE2CE]/80 text-[#55361F]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Orders List ─────────────────────────────────── */}
            {filteredOrders.length === 0 ? (
              /* Empty State */
              <div className="bg-[#FCFAF5] border-[1.5px] border-[#EDE2CE] rounded-[28px] p-12 text-center flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-[#FAF5E9] border-2 border-[#EDE2CE] flex items-center justify-center mb-4">
                  <PackageIcon className="w-10 h-10 text-[#C8965B]" />
                </div>
                <h3
                  className="font-serif font-bold text-xl sm:text-2xl text-[#172012] mb-2"
                  style={{ fontFamily: "Playfair Display, Lora, serif" }}
                >
                  No Orders Found
                </h3>
                <p className="text-xs sm:text-sm text-[#83867C] max-w-md mb-6 leading-relaxed">
                  You don’t have any orders with status &ldquo;{activeTab}&rdquo; right now. Explore our chef-crafted menu to place an order!
                </p>
                <Link
                  href="/menu"
                  className="px-6 py-3 rounded-full bg-[#45542E] hover:bg-[#344023] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
                >
                  Browse Menu
                </Link>
              </div>
            ) : (
              /* List of Order Cards */
              <div className="space-y-5">
                {filteredOrders.map((order) => {
                  const canCancel =
                    order.status === "Ordered" || order.status === "Pending";

                  return (
                    <article
                      key={order.id}
                      className="bg-[#FCFAF5] border-[1.5px] border-[#EDE2CE] rounded-[24px] p-5 sm:p-7 shadow-xs hover:border-[#C9A77C]/60 transition-colors"
                    >
                      {/* Card Header: ID, Date, Status */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EDE2CE]/80">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className="font-serif font-bold text-base sm:text-lg text-[#172012] tracking-tight"
                            style={{
                              fontFamily: "Playfair Display, Lora, serif",
                            }}
                          >
                            Order #{order.id}
                          </span>
                          <span className="text-[#EDE2CE] hidden sm:inline">•</span>
                          <span className="text-xs text-[#83867C]">
                            {order.date} at {order.time}
                          </span>
                        </div>

                        <div>
                          <StatusBadge status={order.status} />
                        </div>
                      </div>

                      {/* Card Items List */}
                      <div className="py-4 space-y-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-4 py-1.5"
                          >
                            {/* Left: Thumbnail & Info */}
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-[12px] bg-[#FAF5E9] border border-[#EDE2CE] overflow-hidden flex-shrink-0">
                                <Image
                                  src={item.image || "/assets/dish_pizza.png"}
                                  alt={item.name}
                                  fill
                                  className="object-contain p-1"
                                />
                              </div>

                              <div className="min-w-0">
                                <h4 className="font-serif font-semibold text-xs sm:text-sm text-[#172012] truncate">
                                  {item.name}
                                </h4>
                                <span className="text-[11px] sm:text-xs text-[#83867C]">
                                  Qty: {item.quantity} × ₹{item.price}
                                </span>
                              </div>
                            </div>

                            {/* Right: Item Total */}
                            <div className="text-right flex-shrink-0">
                              <span className="font-serif font-bold text-xs sm:text-sm text-[#172012]">
                                ₹{item.price * item.quantity}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Card Footer: Metadata & Actions */}
                      <div className="pt-4 border-t border-[#EDE2CE]/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        {/* Delivery & Payment Meta */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#83867C]">
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-[#172012]">
                              Payment:
                            </span>
                            <span className="text-[#45542E] font-semibold">
                              {order.paymentMethod}
                            </span>
                          </div>
                          <span className="text-[#EDE2CE] hidden sm:inline">•</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-[#172012]">
                              Total:
                            </span>
                            <span
                              className="font-serif font-bold text-base sm:text-lg text-[#172012]"
                              style={{
                                fontFamily: "Playfair Display, Lora, serif",
                              }}
                            >
                              ₹{order.total}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3 self-end md:self-auto">
                          {/* Cancel Order Button (Available only if Pending / Ordered) */}
                          {canCancel && (
                            <button
                              type="button"
                              onClick={() => setCancellingOrder(order)}
                              className="px-4 py-2 rounded-[10px] border border-[#FECACA] bg-[#FEE2E2]/60 hover:bg-[#FEE2E2] text-[#991B1B] text-xs font-semibold transition-colors shadow-2xs"
                            >
                              Cancel Order
                            </button>
                          )}

                          {/* View Order Button */}
                          <button
                            type="button"
                            onClick={() => setViewingOrder(order)}
                            className="px-5 py-2 rounded-[10px] bg-[#FBF5E9] hover:bg-[#f2e7d3] border-[1.5px] border-[#C9A77C] text-[#55361F] text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
                          >
                            <span>View Order</span>
                            <ArrowRightIcon className="w-3.5 h-3.5 text-[#55361F]" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. VIEW ORDER DETAILS MODAL                               */}
      {/* ========================================================= */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div
            className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[28px] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            style={{ fontFamily: "Arimo, Inter, sans-serif" }}
          >
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setViewingOrder(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#EDE2CE]/50 hover:bg-[#EDE2CE] text-[#172012] flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-3 h-3 rounded-full bg-[#45542E]" />
              <div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#172012]">
                  Order #{viewingOrder.id}
                </h3>
                <span className="text-xs text-[#83867C]">
                  Placed on {viewingOrder.date} at {viewingOrder.time}
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs text-[#83867C]">
              {/* Status & Payment Overview */}
              <div className="bg-white p-4 rounded-[14px] border border-[#EDE2CE] flex items-center justify-between">
                <div>
                  <span className="block text-[10px] text-[#83867C] uppercase font-semibold">
                    Current Status
                  </span>
                  <div className="mt-1">
                    <StatusBadge status={viewingOrder.status} />
                  </div>
                </div>

                <div className="text-right">
                  <span className="block text-[10px] text-[#83867C] uppercase font-semibold">
                    Payment Mode
                  </span>
                  <span className="font-semibold text-xs text-[#45542E] mt-1 inline-block">
                    {viewingOrder.paymentMethod}
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div className="bg-white p-4 rounded-[14px] border border-[#EDE2CE]">
                <h4 className="font-bold text-xs text-[#172012] mb-3 uppercase tracking-wider">
                  Items Breakdown
                </h4>
                <div className="divide-y divide-[#EDE2CE]/60">
                  {viewingOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-2.5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-8 h-8 rounded-lg bg-[#FAF5E9] overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image || "/assets/dish_pizza.png"}
                            alt={item.name}
                            fill
                            className="object-contain p-0.5"
                          />
                        </div>
                        <div>
                          <span className="text-[#172012] font-semibold block">
                            {item.name}
                          </span>
                          <span className="text-[11px] text-[#83867C]">
                            Qty: {item.quantity} × ₹{item.price}
                          </span>
                        </div>
                      </div>
                      <span className="font-bold text-[#172012]">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white p-4 rounded-[14px] border border-[#EDE2CE] space-y-1.5">
                <h4 className="font-bold text-xs text-[#172012] mb-2 uppercase tracking-wider">
                  Delivery Details
                </h4>
                <div className="flex justify-between">
                  <span>Customer Name:</span>
                  <span className="font-semibold text-[#172012]">
                    {viewingOrder.customerName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Contact:</span>
                  <span className="font-semibold text-[#172012]">
                    {viewingOrder.customerPhone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Address:</span>
                  <span className="font-semibold text-[#172012] text-right max-w-[220px]">
                    {viewingOrder.deliveryAddress}
                  </span>
                </div>
              </div>

              {/* Price Calculation */}
              <div className="bg-white p-4 rounded-[14px] border border-[#EDE2CE] space-y-2">
                <div className="flex justify-between">
                  <span>Item Subtotal:</span>
                  <span className="font-semibold text-[#172012]">
                    ₹{viewingOrder.subtotal}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee:</span>
                  <span className="font-semibold text-[#172012]">
                    ₹{viewingOrder.deliveryFee}
                  </span>
                </div>
                {viewingOrder.discount > 0 && (
                  <div className="flex justify-between text-[#45542E]">
                    <span>Discount:</span>
                    <span>-₹{viewingOrder.discount}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-[#EDE2CE] text-sm">
                  <span className="font-bold text-[#172012]">
                    Total Amount:
                  </span>
                  <span className="font-serif font-bold text-base text-[#172012]">
                    ₹{viewingOrder.total}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  alert(
                    `Invoice receipt for Order #${viewingOrder.id} ready to print.`
                  );
                }}
                className="text-xs font-semibold text-[#45542E] hover:underline"
              >
                Download Receipt
              </button>

              <button
                type="button"
                onClick={() => setViewingOrder(null)}
                className="px-6 py-2.5 rounded-full bg-[#45542E] text-white text-xs font-bold hover:bg-[#344023] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. CANCEL ORDER CONFIRMATION MODAL                        */}
      {/* ========================================================= */}
      {cancellingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FCFAF5] border border-[#EDE2CE] rounded-[24px] max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setCancellingOrder(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#EDE2CE]/50 hover:bg-[#EDE2CE] text-[#172012] flex items-center justify-center transition-colors"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center mb-4">
              <XCircleIcon className="w-6 h-6" />
            </div>

            <h3
              className="font-serif font-bold text-xl text-[#172012] mb-2"
              style={{ fontFamily: "Playfair Display, Lora, serif" }}
            >
              Cancel Order #{cancellingOrder.id}?
            </h3>

            <p className="text-xs sm:text-sm text-[#83867C] mb-6 leading-relaxed">
              Are you sure you want to cancel this order? This action will halt kitchen preparation and cannot be undone.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setCancellingOrder(null)}
                className="px-4 py-2.5 rounded-full border border-[#EDE2CE] bg-white text-xs font-semibold text-[#55361F] hover:bg-[#FAF5E9] transition-colors"
              >
                Keep Order
              </button>

              <button
                type="button"
                onClick={handleCancelConfirm}
                className="px-5 py-2.5 rounded-full bg-[#991B1B] hover:bg-[#7f1d1d] text-white text-xs font-bold transition-colors shadow-xs"
              >
                Yes, Cancel Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
