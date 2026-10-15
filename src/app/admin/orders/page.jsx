"use client";

import Link from "next/link";
import { useState } from "react";

/* =========================================================
   ORDER DATA
========================================================= */

const initialOrders = [
    {
        id: "#0012345",
        customer: "Muskan Kumari",
        category: "Pizza",
        total: "₹378",
        status: "On Delivery",
        avatar: "M",
    },
    {
        id: "#0012344",
        customer: "Rahul Singh",
        category: "Pasta",
        total: "₹249",
        status: "Delivered",
        avatar: "R",
    },
    {
        id: "#0012343",
        customer: "Priya Verma",
        category: "Burger",
        total: "₹420",
        status: "Cancelled",
        avatar: "P",
    },
    {
        id: "#0012342",
        customer: "Aman Kumar",
        category: "Indian",
        total: "₹620",
        status: "Pending",
        avatar: "A",
    },
    {
        id: "#0012341",
        customer: "Sneha Gupta",
        category: "Desserts",
        total: "₹199",
        status: "Delivered",
        avatar: "S",
    },
];

/* =========================================================
   ICONS
========================================================= */

function MenuIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
        >
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
        </svg>
    );
}

function CloseIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
        >
            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function DashboardIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <rect x="14" y="14" width="6" height="6" rx="1" />
        </svg>
    );
}

function UsersIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <circle cx="9" cy="8" r="3" />
            <path d="M3.8 19c.6-3.1 2.3-4.7 5.2-4.7s4.6 1.6 5.2 4.7" />
            <path d="M15.5 5.5a3 3 0 0 1 0 5.8M16 14.2c2.3.4 3.6 1.9 4.1 4.3" />
        </svg>
    );
}

function CategoryIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <rect x="14" y="14" width="6" height="6" rx="1" />
        </svg>
    );
}

function FoodIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <path d="M5 11h14" />
            <path d="M7 11c.5 4.7 2.2 7 5 7s4.5-2.3 5-7" />
            <path d="M8 7c0-2 1-3 2-3M12 7c0-2 1.2-3 2-3M16 7c0-1.5.7-2.5 1.5-3" />
        </svg>
    );
}

function OrderIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <rect x="5" y="4" width="14" height="16" rx="2" />
            <path d="M8 9h8M8 13h6M8 17h7" />
        </svg>
    );
}

function SettingsIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <circle cx="12" cy="12" r="3" />
            <path d="M19 13.5a7.5 7.5 0 0 0 0-3l2-1.5-2-3-2.3.9a7.2 7.2 0 0 0-2.5-1.5L14 3h-4l-.3 2.4a7.2 7.2 0 0 0-2.5 1.5L5 6 3 9l2 1.5a7.5 7.5 0 0 0 0 3L3 15l2 3 2.2-.9a7.2 7.2 0 0 0 2.5 1.5L10 21h4l.3-2.4a7.2 7.2 0 0 0 2.5-1.5L19 18l2-3-2-1.5Z" />
        </svg>
    );
}

function LogoutIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <path d="M10 5H5v14h5" />
            <path d="M14 8l4 4-4 4M8 12h10" />
        </svg>
    );
}

function SearchIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <circle cx="10.5" cy="10.5" r="5.8" />
            <path d="m15 15 4.5 4.5" />
        </svg>
    );
}

function EyeIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
        >
            <path d="M2.5 12s3.2-5 9.5-5 9.5 5 9.5 5-3.2 5-9.5 5-9.5-5-9.5-5Z" />
            <circle cx="12" cy="12" r="2.5" />
        </svg>
    );
}

function EditIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
        >
            <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
            <path d="m13.5 6.5 4 4" />
        </svg>
    );
}


/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({ status }) {
    const styles = {
        "On Delivery": "bg-[#f5e7d2] text-[#9a642f]",
        Delivered: "bg-[#e4f0e2] text-[#50734d]",
        Cancelled: "bg-[#f4e1dd] text-[#a65b49]",
        Pending: "bg-[#f6ead5] text-[#9b6a32]",
    };

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1.5 text-[9px] font-semibold whitespace-nowrap ${styles[status] || "bg-[#eee8df] text-[#70665e]"
                }`}
        >
            {status}
        </span>
    );
}


/* =========================================================
   MAIN PAGE
========================================================= */

export default function ManageOrdersPage() {
    const [orders, setOrders] = useState(initialOrders);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All Status");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const filteredOrders = orders.filter((order) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            order.id.toLowerCase().includes(searchText) ||
            order.customer.toLowerCase().includes(searchText) ||
            order.category.toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === "All Status" ||
            order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <main className="min-h-screen bg-[#f2eee6] text-[#302821]">

            <div className="flex min-h-screen">

                {/* =================================================
                    MOBILE SIDEBAR BACKDROP & DRAWER
                ================================================== */}

                {mobileMenuOpen && (
                    <div
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-50 w-[260px] flex flex-col bg-[#30231c] text-[#eee4d7] md:hidden transform transition-transform duration-300 ease-in-out shadow-2xl ${
                        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    {/* LOGO */}
                    <div className="px-6 pt-6 pb-6 border-b border-[#514037] flex items-center justify-between">
                        <Link
                            href="/"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-3"
                        >
                            <div className="w-10 h-10 rounded-full bg-[#c49a69] text-[#30231c] flex items-center justify-center">
                                <span className="font-serif text-[19px] font-bold">
                                    S
                                </span>
                            </div>

                            <div>
                                <p className="font-serif text-[19px] leading-none">
                                    Savoré
                                </p>
                                <p className="mt-1.5 text-[7px] tracking-[0.17em] text-[#bcae9f]">
                                    RESTAURANT &amp; KITCHEN
                                </p>
                            </div>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(false)}
                            className="p-1.5 rounded-lg text-[#cfc1b4] hover:bg-[#47342a] transition"
                            aria-label="Close navigation"
                        >
                            <CloseIcon />
                        </button>
                    </div>

                    {/* NAVIGATION */}
                    <nav className="flex-1 px-4 py-6 overflow-y-auto">
                        <p className="px-3 mb-3 text-[9px] uppercase tracking-[0.18em] text-[#8f7d6d]">
                            Main Menu
                        </p>

                        <div className="space-y-1.5">
                            <Link
                                href="/admin"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <DashboardIcon />
                                Dashboard
                            </Link>

                            <Link
                                href="/admin/admins"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <UsersIcon />
                                Manage Admin
                            </Link>

                            <Link
                                href="/admin/categories"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <CategoryIcon />
                                Categories
                            </Link>

                            <Link
                                href="/admin/foods"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <FoodIcon />
                                Food Items
                            </Link>

                            <Link
                                href="/admin/orders"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
                            >
                                <OrderIcon />
                                Orders
                            </Link>
                        </div>

                        <p className="px-3 mt-9 mb-3 text-[9px] uppercase tracking-[0.18em] text-[#8f7d6d]">
                            System
                        </p>

                        <div className="space-y-1.5">
                            <Link
                                href="#"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <SettingsIcon />
                                Settings
                            </Link>

                            <Link
                                href="/admin/login"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <LogoutIcon />
                                Logout
                            </Link>
                        </div>
                    </nav>

                    {/* SIDEBAR BOTTOM */}
                    <div className="p-5 border-t border-[#514037]">
                        <div className="rounded-[10px] bg-[#3b2b23] p-3.5">
                            <p className="text-[9px] text-[#9f8c7b]">
                                Logged in as
                            </p>
                            <p className="mt-1 text-[12px] font-semibold text-[#eee5d9]">
                                Admin
                            </p>
                            <p className="mt-1 text-[9px] text-[#9f8c7b]">
                                admin@savore.com
                            </p>
                        </div>
                    </div>
                </aside>

                {/* =================================================
                    DESKTOP SIDEBAR
                ================================================== */}

                <aside className="hidden md:flex w-[230px] lg:w-[245px] shrink-0 flex-col bg-[#30231c] text-[#eee4d7]">

                    {/* LOGO */}

                    <div className="px-6 pt-6 pb-7 border-b border-[#514037]">

                        <Link
                            href="/"
                            className="flex items-center gap-3"
                        >

                            <div className="w-10 h-10 rounded-full bg-[#c49a69] text-[#30231c] flex items-center justify-center">

                                <span className="font-serif text-[19px] font-bold">
                                    S
                                </span>

                            </div>

                            <div>

                                <p className="font-serif text-[19px] leading-none">
                                    Savoré
                                </p>

                                <p className="mt-1.5 text-[7px] tracking-[0.17em] text-[#bcae9f]">
                                    RESTAURANT &amp; KITCHEN
                                </p>

                            </div>

                        </Link>

                    </div>


                    {/* NAVIGATION */}

                    <nav className="flex-1 px-4 py-6">

                        <p className="px-3 mb-3 text-[9px] uppercase tracking-[0.18em] text-[#8f7d6d]">
                            Main Menu
                        </p>

                        <div className="space-y-1.5">

                            <Link
                                href="/admin"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <DashboardIcon />
                                Dashboard
                            </Link>


                            <Link
                                href="/admin/admins"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <UsersIcon />
                                Manage Admin
                            </Link>


                            <Link
                                href="/admin/categories"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <CategoryIcon />
                                Categories
                            </Link>


                            <Link
                                href="/admin/foods"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <FoodIcon />
                                Food Items
                            </Link>


                            {/* ACTIVE */}

                            <Link
                                href="/admin/orders"
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
                            >
                                <OrderIcon />
                                Orders
                            </Link>

                        </div>


                        {/* SYSTEM */}

                        <p className="px-3 mt-9 mb-3 text-[9px] uppercase tracking-[0.18em] text-[#8f7d6d]">
                            System
                        </p>

                        <div className="space-y-1.5">

                            <Link
                                href="#"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <SettingsIcon />
                                Settings
                            </Link>


                            <Link
                                href="/admin/login"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
                            >
                                <LogoutIcon />
                                Logout
                            </Link>

                        </div>

                    </nav>

                </aside>


                {/* =================================================
            MAIN
        ================================================== */}

                <section className="flex-1 min-w-0">

                    {/* HEADER */}

                    <header className="h-[68px] sm:h-[72px] bg-[#fffdf8] border-b border-[#e3dbcf] flex items-center justify-between px-4 sm:px-8 lg:px-10">

                        <div className="flex items-center gap-3 min-w-0">

                            {/* MOBILE MENU TOGGLE */}
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(true)}
                                className="md:hidden flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#ded7cd] bg-white text-[#5e554d] hover:bg-[#f7f2e9] transition shrink-0"
                                aria-label="Open navigation"
                            >
                                <MenuIcon />
                            </button>

                            <div className="min-w-0">

                                <p className="text-[10px] text-[#948a80]">
                                    Savoré / Admin / Orders
                                </p>

                                <h1 className="mt-1 font-serif text-[20px] sm:text-[25px] leading-none text-[#302821] truncate">
                                    Manage Orders
                                </h1>

                            </div>

                        </div>


                        <div className="flex items-center gap-3">

                            {/* SEARCH */}

                            <div className="hidden sm:flex h-10 w-[175px] items-center gap-2.5 rounded-full border border-[#ded7cd] bg-white px-4 text-[#756c63]">

                                <SearchIcon />

                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    className="w-full bg-transparent text-[11px] outline-none placeholder:text-[#aaa39c]"
                                />

                            </div>


                            {/* AVATAR */}

                            <div className="h-10 w-10 rounded-full bg-[#6b4934] text-white flex items-center justify-center text-[12px] font-semibold">
                                M
                            </div>

                        </div>

                    </header>


                    {/* =================================================
              BODY
          ================================================== */}

                    <div className="p-4 sm:p-6 lg:p-8 xl:p-10">

                        {/* TITLE */}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>

                                <h2 className="font-serif text-[21px] sm:text-[23px] text-[#302821]">
                                    All Orders
                                </h2>

                                <p className="mt-1 sm:mt-2 text-[11px] text-[#958c84]">
                                    View and manage all customer orders.
                                </p>

                            </div>


                            {/* STATUS FILTER */}

                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                                className="
                  h-11
                  w-full
                  sm:w-auto
                  rounded-[7px]
                  border
                  border-[#ddd5ca]
                  bg-[#fffdf8]
                  px-4
                  text-[11px]
                  text-[#4a413a]
                  outline-none
                "
                            >
                                <option>
                                    All Status
                                </option>

                                <option>
                                    Pending
                                </option>

                                <option>
                                    On Delivery
                                </option>

                                <option>
                                    Delivered
                                </option>

                                <option>
                                    Cancelled
                                </option>

                            </select>

                        </div>


                        {/* =================================================
                SUMMARY CARDS
            ================================================== */}

                        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Total Orders
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#332a24]">
                                    {orders.length}
                                </p>

                            </div>


                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Pending
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#9a6a32]">
                                    {
                                        orders.filter(
                                            (order) =>
                                                order.status === "Pending"
                                        ).length
                                    }
                                </p>

                            </div>


                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    On Delivery
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#9a642f]">
                                    {
                                        orders.filter(
                                            (order) =>
                                                order.status === "On Delivery"
                                        ).length
                                    }
                                </p>

                            </div>


                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Delivered
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#52734e]">
                                    {
                                        orders.filter(
                                            (order) =>
                                                order.status === "Delivered"
                                        ).length
                                    }
                                </p>

                            </div>

                        </div>


                        {/* =================================================
                ORDERS TABLE (Contained Horizontal Scroll)
            ================================================== */}

                        <div className="mt-6 overflow-hidden rounded-[12px] border border-[#e1d9ce] bg-[#fffdf8]">

                            <div className="overflow-x-auto scrollbar-thin">

                                <div className="min-w-[640px]">

                                    {/* TABLE HEADER */}

                                    <div
                                        className="
                          grid
                          grid-cols-[100px_1.7fr_1fr_90px_125px_80px]
                          gap-4
                          items-center
                          border-b
                          border-[#e6dfd5]
                          bg-[#f7f2e9]
                          px-5
                          py-4
                          text-[9px]
                          font-semibold
                          uppercase
                          tracking-[0.08em]
                          text-[#81776e]
                        "
                                    >

                                        <span>
                                            Order ID
                                        </span>

                                        <span>
                                            Customer
                                        </span>

                                        <span>
                                            Category
                                        </span>

                                        <span>
                                            Total
                                        </span>

                                        <span>
                                            Status
                                        </span>

                                        <span className="text-right">
                                            Action
                                        </span>

                                    </div>


                                    {/* ORDER ROWS */}

                                    {filteredOrders.map((order) => (

                                        <div
                                            key={order.id}
                                            className="
                            grid
                            grid-cols-[100px_1.7fr_1fr_90px_125px_80px]
                            gap-4
                            items-center
                            border-b
                            border-[#eee8df]
                            px-5
                            py-4
                            last:border-b-0
                            hover:bg-[#fcf9f3]
                            transition
                          "
                                        >

                                            {/* ORDER ID */}

                                            <div>

                                                <span className="text-[10px] font-semibold text-[#5d4939]">
                                                    {order.id}
                                                </span>

                                            </div>


                                            {/* CUSTOMER */}

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 shrink-0 rounded-full bg-[#e8ddd0] text-[#684833] flex items-center justify-center text-[11px] font-semibold">
                                                    {order.avatar}
                                                </div>

                                                <div>

                                                    <p className="text-[12px] font-semibold text-[#3a3029]">
                                                        {order.customer}
                                                    </p>

                                                    <p className="mt-1 text-[9px] text-[#9a9189]">
                                                        Customer
                                                    </p>

                                                </div>

                                            </div>


                                            {/* CATEGORY */}

                                            <div>

                                                <span className="text-[11px] text-[#696159]">
                                                    {order.category}
                                                </span>

                                            </div>


                                            {/* TOTAL */}

                                            <div>

                                                <span className="text-[12px] font-semibold text-[#46392f]">
                                                    {order.total}
                                                </span>

                                            </div>


                                            {/* STATUS */}

                                            <div>

                                                <StatusBadge
                                                    status={order.status}
                                                />

                                            </div>


                                            {/* ACTION */}

                                            <div className="flex items-center justify-end gap-2">

                                                {/* VIEW */}

                                                <button
                                                    type="button"
                                                    title="View Order"
                                                    className="
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-[6px]
                                border
                                border-[#ddd3c7]
                                bg-white
                                text-[#705039]
                                hover:bg-[#f3ece2]
                                transition
                              "
                                                >
                                                    <EyeIcon />
                                                </button>


                                                {/* EDIT */}

                                                <button
                                                    type="button"
                                                    title="Update Order"
                                                    className="
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-[6px]
                                border
                                border-[#ddd3c7]
                                bg-white
                                text-[#705039]
                                hover:bg-[#f3ece2]
                                transition
                              "
                                                >
                                                    <EditIcon />
                                                </button>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>


                            {/* EMPTY STATE */}

                            {filteredOrders.length === 0 && (

                                <div className="py-16 text-center">

                                    <p className="font-serif text-[22px] text-[#54483f]">
                                        No orders found
                                    </p>

                                    <p className="mt-2 text-[11px] text-[#999087]">
                                        Try another search or status filter.
                                    </p>

                                </div>

                            )}

                        </div>


                        {/* FOOTER */}

                        <div className="mt-5 flex items-center justify-between">

                            <p className="text-[10px] text-[#948a82]">
                                Showing {filteredOrders.length} of{" "}
                                {orders.length} orders
                            </p>

                            <p className="text-[10px] text-[#948a82]">
                                Page 1 of 1
                            </p>

                        </div>

                    </div>

                </section>

            </div>

        </main>
    );
}