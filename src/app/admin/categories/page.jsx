"use client";

import Link from "next/link";
import { useState } from "react";

/* =========================================================
   CATEGORY DATA
========================================================= */

const initialCategories = [
    {
        id: 1,
        name: "Pizza",
        description: "Freshly baked pizzas with premium toppings",
        items: 12,
        status: "Active",
        image: "🍕",
    },
    {
        id: 2,
        name: "Burger",
        description: "Juicy burgers made with fresh ingredients",
        items: 8,
        status: "Active",
        image: "🍔",
    },
    {
        id: 3,
        name: "Pasta",
        description: "Creamy and flavorful Italian pasta",
        items: 7,
        status: "Active",
        image: "🍝",
    },
    {
        id: 4,
        name: "Indian",
        description: "Authentic Indian dishes and specialties",
        items: 10,
        status: "Active",
        image: "🍛",
    },
    {
        id: 5,
        name: "Chinese",
        description: "Wok-tossed Chinese favorites",
        items: 6,
        status: "Active",
        image: "🥡",
    },
    {
        id: 6,
        name: "Beverages",
        description: "Refreshing hot and cold beverages",
        items: 5,
        status: "Active",
        image: "🥤",
    },
    {
        id: 7,
        name: "Desserts",
        description: "Sweet treats to complete your meal",
        items: 8,
        status: "Active",
        image: "🍰",
    },
    {
        id: 8,
        name: "Snacks",
        description: "Quick bites and delicious snacks",
        items: 5,
        status: "Active",
        image: "🍟",
    },
];


/* =========================================================
   ICONS
========================================================= */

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

function PlusIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            <path d="M12 5v14M5 12h14" />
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

function DeleteIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
        >
            <path d="M4 7h16" />
            <path d="M9 7V4h6v3" />
            <path d="M7 7l1 13h8l1-13" />
            <path d="M10 11v5M14 11v5" />
        </svg>
    );
}

function MenuIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            <path d="M4 6h16M4 12h16M4 18h16" />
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
            strokeWidth="2"
        >
            <path d="M6 6l12 12M6 18L18 6" />
        </svg>
    );
}

function CategoryImage({ image }) {
    return (
        <div className="w-[48px] h-[48px] shrink-0 rounded-[9px] bg-[#eee4d5] flex items-center justify-center text-[27px]">
            {image}
        </div>
    );
}


/* =========================================================
   MAIN PAGE
========================================================= */

export default function ManageCategoriesPage() {
    const [categories, setCategories] = useState(initialCategories);
    const [search, setSearch] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase())
    );

    const deleteCategory = (id) => {
        setCategories((current) =>
            current.filter((category) => category.id !== id)
        );
    };

    return (
        <main className="min-h-screen bg-[#f2eee6] text-[#302821]">

            <div className="flex min-h-screen">

                {/* =================================================
                    MOBILE SIDEBAR (DRAWER)
                ================================================== */}
                {mobileMenuOpen && (
                    <div
                        onClick={() => setMobileMenuOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-50 w-[260px] flex flex-col bg-[#30231c] text-[#eee4d7] transform transition-transform duration-300 ease-in-out md:hidden ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    {/* LOGO & CLOSE */}
                    <div className="px-6 pt-6 pb-7 border-b border-[#514037] flex items-center justify-between">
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
                            aria-label="Close navigation menu"
                            className="p-1 rounded-[6px] text-[#cfc1b4] hover:bg-[#47342a] transition"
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
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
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
            SIDEBAR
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


                            {/* ACTIVE */}

                            <Link
                                href="/admin/categories"
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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


                            <Link
                                href="/admin/orders"
                                className="flex items-center gap-3 rounded-[8px] px-3.5 py-3 text-[12px] text-[#cfc1b4] hover:bg-[#47342a] transition"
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

                    <header className="h-[72px] bg-[#fffdf8] border-b border-[#e3dbcf] flex items-center justify-between px-4 sm:px-8 lg:px-10">

                        <div className="flex items-center gap-3 min-w-0">

                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(true)}
                                aria-label="Open mobile navigation menu"
                                className="md:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border border-[#d6cdc0] text-[#302821] hover:bg-[#ede5d8] transition"
                            >
                                <MenuIcon />
                            </button>

                            <div className="min-w-0">

                                <p className="text-[10px] text-[#948a80]">
                                    Savoré / Admin / Categories
                                </p>

                                <h1 className="mt-1 font-serif text-[20px] sm:text-[25px] leading-none text-[#302821] truncate">
                                    Manage Categories
                                </h1>

                            </div>

                        </div>


                        <div className="flex items-center gap-3 shrink-0">

                            {/* SEARCH */}

                            <div className="hidden sm:flex h-10 w-[175px] items-center gap-2.5 rounded-full border border-[#ded7cd] bg-white px-4 text-[#756c63]">

                                <SearchIcon />

                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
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

                        {/* TITLE + BUTTON */}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>

                                <h2 className="font-serif text-[21px] sm:text-[23px] text-[#302821]">
                                    Food Categories
                                </h2>

                                <p className="mt-1.5 text-[11px] text-[#958c84]">
                                    Create and manage categories for your restaurant menu.
                                </p>

                            </div>


                            <button
                                type="button"
                                className="
                  w-full
                  sm:w-auto
                  inline-flex
                  items-center
                  justify-center
                  gap-2.5
                  rounded-[8px]
                  bg-[#5a3b29]
                  px-5
                  py-3
                  text-[11px]
                  font-semibold
                  text-white
                  shadow-[0_5px_14px_rgba(90,59,41,0.16)]
                  hover:bg-[#472f21]
                  transition
                "
                            >
                                <PlusIcon />
                                Add New Category
                            </button>

                        </div>


                        {/* =================================================
                SEARCH / SUMMARY
            ================================================== */}

                        <div className="mt-6 rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-4">

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                                <div>

                                    <p className="text-[10px] uppercase tracking-[0.08em] text-[#91877d]">
                                        Total Categories
                                    </p>

                                    <p className="mt-1 text-[24px] font-semibold text-[#332a24]">
                                        {categories.length}
                                    </p>

                                </div>


                                <div className="flex items-center gap-2">

                                    <div className="w-2.5 h-2.5 rounded-full bg-[#587650]" />

                                    <span className="text-[11px] text-[#71675f]">
                                        {categories.filter(
                                            (category) => category.status === "Active"
                                        ).length}{" "}
                                        Active Categories
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                CATEGORY GRID
            ================================================== */}

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">

                            {filteredCategories.map((category) => (

                                <div
                                    key={category.id}
                                    className="
                    group
                    rounded-[12px]
                    border
                    border-[#e1d9ce]
                    bg-[#fffdf8]
                    p-4
                    sm:p-5
                    hover:-translate-y-0.5
                    hover:shadow-[0_10px_25px_rgba(65,49,35,0.07)]
                    transition-all
                  "
                                >

                                    {/* TOP */}

                                    <div className="flex items-start justify-between">

                                        <CategoryImage image={category.image} />

                                        <span className="rounded-full bg-[#e5f0e3] px-3 py-1.5 text-[9px] font-semibold text-[#50724c]">
                                            {category.status}
                                        </span>

                                    </div>


                                    {/* CONTENT */}

                                    <div className="mt-5">

                                        <h3 className="font-serif text-[21px] text-[#332a24]">
                                            {category.name}
                                        </h3>

                                        <p className="mt-2 min-h-[42px] text-[11px] leading-[1.6] text-[#8e857d]">
                                            {category.description}
                                        </p>

                                    </div>


                                    {/* BOTTOM */}

                                    <div className="mt-5 flex items-center justify-between border-t border-[#eee7de] pt-4">

                                        <div>

                                            <p className="text-[9px] text-[#9b928a]">
                                                Food Items
                                            </p>

                                            <p className="mt-1 text-[15px] font-semibold text-[#43372f]">
                                                {category.items}
                                            </p>

                                        </div>


                                        {/* ACTIONS */}

                                        <div className="flex items-center gap-2">

                                            <button
                                                type="button"
                                                title="Edit Category"
                                                className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-[7px]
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


                                            <button
                                                type="button"
                                                title="Delete Category"
                                                onClick={() => deleteCategory(category.id)}
                                                className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-[7px]
                          border
                          border-[#ead3cd]
                          bg-[#fffafa]
                          text-[#a45948]
                          hover:bg-[#f7e8e4]
                          transition
                        "
                                            >
                                                <DeleteIcon />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>


                        {/* EMPTY STATE */}

                        {filteredCategories.length === 0 && (

                            <div className="mt-6 rounded-[12px] border border-[#e1d9ce] bg-[#fffdf8] py-16 text-center">

                                <p className="font-serif text-[22px] text-[#54483f]">
                                    No categories found
                                </p>

                                <p className="mt-2 text-[11px] text-[#999087]">
                                    Try searching for another category.
                                </p>

                            </div>

                        )}


                        {/* FOOTER */}

                        <div className="mt-5 flex items-center justify-between">

                            <p className="text-[10px] text-[#948a82]">
                                Showing {filteredCategories.length} of{" "}
                                {categories.length} categories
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