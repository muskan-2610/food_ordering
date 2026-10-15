"use client";

import Link from "next/link";
import { useState } from "react";

const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: "₹249",
        image: "🍕",
        status: "Active",
    },
    {
        id: 2,
        name: "Pasta Alfredo",
        category: "Pasta",
        price: "₹249",
        image: "🍝",
        status: "Active",
    },
    {
        id: 3,
        name: "Chicken Burger",
        category: "Burger",
        price: "₹199",
        image: "🍔",
        status: "Active",
    },
    {
        id: 4,
        name: "Veg Biryani",
        category: "Indian",
        price: "₹199",
        image: "🍛",
        status: "Active",
    },
    {
        id: 5,
        name: "Chocolate Brownie",
        category: "Desserts",
        price: "₹180",
        image: "🍫",
        status: "Active",
    },
];

/* ================= ICONS ================= */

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

function SearchIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
        >
            <circle cx="10.5" cy="10.5" r="5.8" />
            <path d="m15 15 4.5 4.5" />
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
            <path d="M8 7c0-2 1-3 2-3M12 7c0-2 1-3 2-3M16 7c0-1.5.7-2.5 1.5-3" />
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

function FoodImage({ food }) {
    return (
        <div className="w-[44px] h-[44px] rounded-[8px] bg-[#eee4d5] flex items-center justify-center text-[25px] overflow-hidden">
            {food.image}
        </div>
    );
}

/* ================= MAIN PAGE ================= */

export default function ManageFoodsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [items, setItems] = useState(foods);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const filteredFoods = items.filter((food) => {
        const matchesSearch = food.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || food.category === category;

        return matchesSearch && matchesCategory;
    });

    const deleteFood = (id) => {
        setItems((current) =>
            current.filter((food) => food.id !== id)
        );
    };

    return (
        <main className="min-h-screen bg-[#f2eee6] text-[#302821]">

            <div className="flex min-h-screen">

                {/* =====================================================
                    MOBILE SIDEBAR BACKDROP & DRAWER
                ====================================================== */}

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
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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

                {/* =====================================================
                    DESKTOP SIDEBAR
                ====================================================== */}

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


                            {/* ACTIVE */}

                            <Link
                                href="/admin/foods"
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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


                {/* =====================================================
            MAIN CONTENT
        ====================================================== */}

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
                                    Savoré / Admin / Food Items
                                </p>

                                <h1 className="mt-1 font-serif text-[20px] sm:text-[25px] leading-none text-[#302821] truncate">
                                    Manage Food
                                </h1>

                            </div>

                        </div>


                        <div className="flex items-center gap-4 shrink-0">

                            {/* SEARCH */}

                            <div className="hidden sm:flex h-10 w-[175px] items-center gap-2.5 rounded-full border border-[#ded7cd] bg-white px-4 text-[#756c63]">

                                <SearchIcon />

                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    className="w-full bg-transparent text-[11px] outline-none placeholder:text-[#aaa39c]"
                                />

                            </div>


                            {/* AVATAR */}

                            <div className="w-10 h-10 rounded-full bg-[#6b4934] text-white flex items-center justify-center text-[12px] font-semibold">
                                M
                            </div>

                        </div>

                    </header>


                    {/* PAGE BODY */}

                    <div className="p-4 sm:p-6 lg:p-8 xl:p-10">

                        {/* TITLE */}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>

                                <h2 className="font-serif text-[21px] sm:text-[23px] text-[#302821]">
                                    Manage Food Items
                                </h2>

                                <p className="mt-1.5 text-[11px] text-[#958c84]">
                                    Add, edit and manage all restaurant food items.
                                </p>

                            </div>


                            {/* ADD FOOD */}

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
                                Add New Food
                            </button>

                        </div>


                        {/* FILTER BAR */}

                        <div className="mt-6 rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-4">

                            <div className="flex flex-col sm:flex-row gap-3">

                                {/* SEARCH */}

                                <div className="flex h-11 flex-1 items-center gap-2.5 rounded-[7px] border border-[#ddd5ca] bg-white px-4">

                                    <SearchIcon />

                                    <input
                                        type="text"
                                        placeholder="Search food item..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-full bg-transparent text-[11px] outline-none placeholder:text-[#aaa39c]"
                                    />

                                </div>


                                {/* CATEGORY */}

                                <select
                                    value={category}
                                    onChange={(e) =>
                                        setCategory(e.target.value)
                                    }
                                    className="
                    w-full
                    sm:w-[180px]
                    h-11
                    rounded-[7px]
                    border
                    border-[#ddd5ca]
                    bg-white
                    px-4
                    text-[11px]
                    text-[#4a413a]
                    outline-none
                  "
                                >
                                    <option value="All">
                                        All Categories
                                    </option>

                                    <option value="Pizza">
                                        Pizza
                                    </option>

                                    <option value="Pasta">
                                        Pasta
                                    </option>

                                    <option value="Burger">
                                        Burger
                                    </option>

                                    <option value="Indian">
                                        Indian
                                    </option>

                                    <option value="Desserts">
                                        Desserts
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* =================================================
                FOOD TABLE
            ================================================= */}

                        <div className="mt-5 overflow-hidden rounded-[11px] border border-[#e1d9ce] bg-[#fffdf8]">
                            <div className="overflow-x-auto scrollbar-thin">
                                <div className="min-w-0 sm:min-w-[620px]">

                            {/* TABLE HEADER */}

                            <div
                                className="
                  hidden
                  sm:grid
                  grid-cols-[75px_1.7fr_1fr_90px_90px_90px]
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
                                    Image
                                </span>

                                <span>
                                    Food Name
                                </span>

                                <span>
                                    Category
                                </span>

                                <span>
                                    Price
                                </span>

                                <span>
                                    Status
                                </span>

                                <span className="text-right">
                                    Action
                                </span>

                            </div>


                            {/* FOOD ROWS */}

                            {filteredFoods.map((food) => (

                                <div
                                    key={food.id}
                                    className="
                    grid
                    grid-cols-1
                    sm:grid-cols-[75px_1.7fr_1fr_90px_90px_90px]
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

                                    {/* IMAGE */}

                                    <div className="flex items-center gap-4 sm:block">

                                        <FoodImage food={food} />

                                        <span className="sm:hidden text-[13px] font-semibold text-[#3b332d]">
                                            {food.name}
                                        </span>

                                    </div>


                                    {/* FOOD NAME */}

                                    <div className="hidden sm:block">

                                        <p className="text-[13px] font-semibold text-[#3a3029]">
                                            {food.name}
                                        </p>

                                        <p className="mt-1.5 text-[10px] text-[#9a9189]">
                                            Freshly prepared
                                        </p>

                                    </div>


                                    {/* CATEGORY */}

                                    <div>

                                        <span className="text-[11px] text-[#696159]">
                                            {food.category}
                                        </span>

                                    </div>


                                    {/* PRICE */}

                                    <div>

                                        <span className="text-[12px] font-semibold text-[#46392f]">
                                            {food.price}
                                        </span>

                                    </div>


                                    {/* STATUS */}

                                    <div>

                                        <span className="inline-flex rounded-full bg-[#e5f0e3] px-3 py-1.5 text-[9px] font-semibold text-[#50724c]">
                                            {food.status}
                                        </span>

                                    </div>


                                    {/* ACTION */}

                                    <div className="flex items-center justify-start sm:justify-end gap-2.5">

                                        {/* EDIT */}

                                        <button
                                            type="button"
                                            title="Edit"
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


                                        {/* DELETE */}

                                        <button
                                            type="button"
                                            title="Delete"
                                            onClick={() =>
                                                deleteFood(food.id)
                                            }
                                            className="
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-[6px]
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

                            ))}


                            {/* EMPTY */}

                            {filteredFoods.length === 0 && (

                                <div className="py-16 text-center">

                                    <p className="font-serif text-[21px] text-[#54483f]">
                                        No food items found
                                    </p>

                                    <p className="mt-2 text-[11px] text-[#999087]">
                                        Try another search or category.
                                    </p>

                                </div>

                            )}

                                </div>
                            </div>
                        </div>


                        {/* FOOTER */}

                        <div className="mt-4 flex items-center justify-between">

                            <p className="text-[10px] text-[#948a82]">
                                Showing {filteredFoods.length} of{" "}
                                {items.length} food items
                            </p>

                            <div className="text-[10px] text-[#948a82]">
                                Page 1 of 1
                            </div>

                        </div>

                    </div>

                </section>

            </div>

        </main>
    );
}