"use client";

import Link from "next/link";
import { useState } from "react";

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
            <path d="M8 7c0-2 1-3 2-3M12 7c0-2 1-3 2-3M16 7c0-1.5.7-2.5 1.5-3" />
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

function BellIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
        </svg>
    );
}

function StatIcon({ type }) {
    if (type === "orders") {
        return (
            <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
            >
                <rect x="5" y="4" width="14" height="16" rx="2" />
                <path d="M8 8h8M8 12h6M8 16h4" />
            </svg>
        );
    }

    if (type === "users") {
        return (
            <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
            >
                <circle cx="9" cy="8" r="3" />
                <path d="M4 19c.6-3 2.2-4.5 5-4.5s4.4 1.5 5 4.5" />
                <path d="M16 5.5a3 3 0 0 1 0 5.5M16 14c2 .5 3.2 2 3.7 4.5" />
            </svg>
        );
    }

    if (type === "food") {
        return <FoodIcon />;
    }

    return (
        <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
        >
            <path d="M5 12a7 7 0 0 1 14 0v6H5z" />
            <path d="M8 12h8M9 15h6" />
        </svg>
    );
}


/* =========================================================
   TREND
========================================================= */

function Trend({ children, positive = true }) {
    return (
        <span
            className={`text-[10px] font-semibold ${positive ? "text-[#54724b]" : "text-[#b46a43]"
                }`}
        >
            {positive ? "↗" : "↘"} {children}
        </span>
    );
}


/* =========================================================
   RECENT ORDER
========================================================= */

function OrderRow({
    id,
    price,
    status,
    statusClass,
    avatar,
}) {
    return (
        <div className="flex items-center gap-3">

            <div className="w-10 h-10 shrink-0 rounded-full bg-[#e8ddd0] text-[#684833] flex items-center justify-center text-[11px] font-semibold">
                {avatar}
            </div>

            <div className="min-w-0 flex-1">

                <p className="text-[11px] font-semibold text-[#3b332d]">
                    {id}
                </p>

                <p className="mt-1 text-[9px] text-[#99918a]">
                    Customer Order
                </p>

            </div>

            <p className="text-[11px] font-semibold text-[#43372f]">
                {price}
            </p>

            <span
                className={`rounded-full px-2.5 py-1.5 text-[8px] font-semibold whitespace-nowrap ${statusClass}`}
            >
                {status}
            </span>

        </div>
    );
}


/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
    href,
    title,
    description,
    icon,
}) {
    return (
        <Link
            href={href}
            className="
        group
        flex
        items-center
        gap-4
        rounded-[11px]
        border
        border-[#e3dcd2]
        bg-[#fffdf8]
        p-4
        hover:-translate-y-0.5
        hover:shadow-[0_8px_20px_rgba(65,49,35,0.07)]
        transition-all
      "
        >

            <div className="w-11 h-11 shrink-0 rounded-[9px] bg-[#f0e7dc] text-[#704b33] flex items-center justify-center">
                {icon}
            </div>

            <div>

                <h3 className="text-[12px] font-semibold text-[#342a24]">
                    {title}
                </h3>

                <p className="mt-1.5 text-[9px] text-[#989087]">
                    {description}
                </p>

            </div>

            <span className="ml-auto text-[17px] text-[#a28d79] group-hover:translate-x-1 transition">
                →
            </span>

        </Link>
    );
}


/* =========================================================
   DASHBOARD
========================================================= */

export default function AdminDashboard() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <main className="min-h-screen bg-[#f2eee6] text-[#28241f]">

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
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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

                            {/* ACTIVE */}

                            <Link
                                href="/admin"
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  bg-[#61422f]
                  px-3.5
                  py-3
                  text-[12px]
                  font-semibold
                  text-white
                "
                            >
                                <DashboardIcon />
                                Dashboard
                            </Link>


                            <Link
                                href="/admin/admins"
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  px-3.5
                  py-3
                  text-[12px]
                  text-[#cfc1b4]
                  hover:bg-[#47342a]
                  transition
                "
                            >
                                <UsersIcon />
                                Manage Admin
                            </Link>


                            <Link
                                href="/admin/categories"
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  px-3.5
                  py-3
                  text-[12px]
                  text-[#cfc1b4]
                  hover:bg-[#47342a]
                  transition
                "
                            >
                                <CategoryIcon />
                                Categories
                            </Link>


                            <Link
                                href="/admin/foods"
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  px-3.5
                  py-3
                  text-[12px]
                  text-[#cfc1b4]
                  hover:bg-[#47342a]
                  transition
                "
                            >
                                <FoodIcon />
                                Food Items
                            </Link>


                            <Link
                                href="/admin/orders"
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  px-3.5
                  py-3
                  text-[12px]
                  text-[#cfc1b4]
                  hover:bg-[#47342a]
                  transition
                "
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
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  px-3.5
                  py-3
                  text-[12px]
                  text-[#cfc1b4]
                  hover:bg-[#47342a]
                  transition
                "
                            >
                                <SettingsIcon />
                                Settings
                            </Link>


                            <Link
                                href="/admin/login"
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-[8px]
                  px-3.5
                  py-3
                  text-[12px]
                  text-[#cfc1b4]
                  hover:bg-[#47342a]
                  transition
                "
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
            MAIN CONTENT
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
                                    Savoré / Admin
                                </p>

                                <h1 className="mt-1 font-serif text-[20px] sm:text-[25px] leading-none text-[#30251e] truncate">
                                    Dashboard
                                </h1>

                            </div>

                        </div>


                        <div className="flex items-center gap-3">

                            {/* SEARCH */}

                            <div className="hidden sm:flex h-10 w-[175px] items-center gap-2.5 rounded-full border border-[#ded7cd] bg-white px-4 text-[#756c63]">

                                <SearchIcon />

                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="
                    w-full
                    bg-transparent
                    text-[11px]
                    outline-none
                    placeholder:text-[#aaa39c]
                  "
                                />

                            </div>


                            {/* NOTIFICATION */}

                            <button
                                type="button"
                                className="
                  relative
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#ded7cd]
                  bg-white
                  text-[#5e554d]
                "
                            >

                                <BellIcon />

                                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#a85b36]" />

                            </button>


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

                        {/* STAT CARDS */}

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

                            {/* TOTAL ORDERS */}

                            <div className="rounded-[12px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-5">

                                <div className="flex items-start justify-between">

                                    <div>

                                        <p className="text-[10px] text-[#918981]">
                                            Total Orders
                                        </p>

                                        <p className="mt-2 text-[20px] sm:text-[27px] font-semibold text-[#2e2924]">
                                            124
                                        </p>

                                        <Trend>
                                            12%
                                        </Trend>

                                    </div>

                                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[9px] bg-[#f1ebe0] text-[#73563e] flex items-center justify-center">
                                        <StatIcon type="orders" />
                                    </div>

                                </div>

                            </div>


                            {/* USERS */}

                            <div className="rounded-[12px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-5">

                                <div className="flex items-start justify-between">

                                    <div>

                                        <p className="text-[10px] text-[#918981]">
                                            Total Users
                                        </p>

                                        <p className="mt-2 text-[20px] sm:text-[27px] font-semibold text-[#2e2924]">
                                            1,248
                                        </p>

                                        <Trend>
                                            8%
                                        </Trend>

                                    </div>

                                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[9px] bg-[#eee8df] text-[#806248] flex items-center justify-center">
                                        <StatIcon type="users" />
                                    </div>

                                </div>

                            </div>


                            {/* DISHES */}

                            <div className="rounded-[12px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-5">

                                <div className="flex items-start justify-between">

                                    <div>

                                        <p className="text-[10px] text-[#918981]">
                                            Total Dishes
                                        </p>

                                        <p className="mt-2 text-[20px] sm:text-[27px] font-semibold text-[#2e2924]">
                                            56
                                        </p>

                                        <Trend positive={false}>
                                            6%
                                        </Trend>

                                    </div>

                                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[9px] bg-[#f5e8d9] text-[#a75f2d] flex items-center justify-center">
                                        <StatIcon type="food" />
                                    </div>

                                </div>

                            </div>


                            {/* REVENUE */}

                            <div className="rounded-[12px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-5">

                                <div className="flex items-start justify-between">

                                    <div>

                                        <p className="text-[10px] text-[#918981]">
                                            Total Revenue
                                        </p>

                                        <p className="mt-2 text-[20px] sm:text-[27px] font-semibold text-[#2e2924]">
                                            ₹52,340
                                        </p>

                                        <Trend>
                                            10%
                                        </Trend>

                                    </div>

                                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[9px] bg-[#e6eee4] text-[#53724e] flex items-center justify-center">
                                        <StatIcon type="revenue" />
                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                LOWER SECTION
            ================================================== */}

                        <div className="mt-6 grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-6">

                            {/* ORDERS CHART */}

                            <div className="rounded-[12px] border border-[#e3dcd2] bg-[#fffdf8] p-5 sm:p-6">

                                <div className="flex items-center justify-between">

                                    <div>

                                        <h2 className="font-serif text-[20px] text-[#302821]">
                                            Orders Overview
                                        </h2>

                                        <p className="mt-1.5 text-[10px] text-[#999087]">
                                            Order performance this month
                                        </p>

                                    </div>


                                    <select
                                        className="
                      rounded-[7px]
                      border
                      border-[#ddd5ca]
                      bg-white
                      px-3
                      py-2
                      text-[10px]
                      outline-none
                    "
                                    >
                                        <option>
                                            July 2026
                                        </option>

                                        <option>
                                            June 2026
                                        </option>

                                        <option>
                                            May 2026
                                        </option>
                                    </select>

                                </div>


                                {/* CHART */}

                                <div className="relative mt-8 h-[250px]">

                                    {/* GRID */}

                                    <div className="absolute inset-0 flex flex-col justify-between">

                                        <div className="border-t border-dashed border-[#e9e2d8]" />
                                        <div className="border-t border-dashed border-[#e9e2d8]" />
                                        <div className="border-t border-dashed border-[#e9e2d8]" />
                                        <div className="border-t border-dashed border-[#e9e2d8]" />
                                        <div className="border-t border-dashed border-[#e9e2d8]" />

                                    </div>


                                    {/* SVG CHART */}

                                    <svg
                                        viewBox="0 0 700 250"
                                        preserveAspectRatio="none"
                                        className="absolute inset-0 w-full h-full"
                                    >

                                        <defs>

                                            <linearGradient
                                                id="areaFill"
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >

                                                <stop
                                                    offset="0%"
                                                    stopColor="#9a7657"
                                                    stopOpacity="0.20"
                                                />

                                                <stop
                                                    offset="100%"
                                                    stopColor="#9a7657"
                                                    stopOpacity="0"
                                                />

                                            </linearGradient>

                                        </defs>


                                        {/* AREA */}

                                        <path
                                            d="
                        M0 195
                        L65 140
                        L125 165
                        L185 115
                        L245 138
                        L310 78
                        L370 118
                        L430 90
                        L495 130
                        L555 76
                        L620 108
                        L700 52
                        L700 250
                        L0 250
                        Z
                      "
                                            fill="url(#areaFill)"
                                        />


                                        {/* LINE */}

                                        <path
                                            d="
                        M0 195
                        L65 140
                        L125 165
                        L185 115
                        L245 138
                        L310 78
                        L370 118
                        L430 90
                        L495 130
                        L555 76
                        L620 108
                        L700 52
                      "
                                            fill="none"
                                            stroke="#56714e"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />


                                        {/* POINTS */}

                                        <circle
                                            cx="65"
                                            cy="140"
                                            r="4"
                                            fill="#fffdf8"
                                            stroke="#56714e"
                                            strokeWidth="2"
                                        />

                                        <circle
                                            cx="185"
                                            cy="115"
                                            r="4"
                                            fill="#fffdf8"
                                            stroke="#56714e"
                                            strokeWidth="2"
                                        />

                                        <circle
                                            cx="310"
                                            cy="78"
                                            r="4"
                                            fill="#fffdf8"
                                            stroke="#56714e"
                                            strokeWidth="2"
                                        />

                                        <circle
                                            cx="430"
                                            cy="90"
                                            r="4"
                                            fill="#fffdf8"
                                            stroke="#56714e"
                                            strokeWidth="2"
                                        />

                                        <circle
                                            cx="555"
                                            cy="76"
                                            r="4"
                                            fill="#fffdf8"
                                            stroke="#56714e"
                                            strokeWidth="2"
                                        />

                                        <circle
                                            cx="700"
                                            cy="52"
                                            r="4"
                                            fill="#fffdf8"
                                            stroke="#56714e"
                                            strokeWidth="2"
                                        />

                                    </svg>


                                    {/* TOOLTIP */}

                                    <div className="absolute right-[15%] top-[18%] rounded-[7px] bg-[#302820] px-3 py-2 text-[9px] text-white shadow-lg">

                                        <p>
                                            23 Jul
                                        </p>

                                        <p className="mt-1 font-semibold">
                                            40 Orders
                                        </p>

                                    </div>


                                    {/* LABELS */}

                                    <div className="absolute bottom-[-25px] left-0 right-0 flex justify-between text-[9px] text-[#9a928a]">

                                        <span>
                                            1 Jul
                                        </span>

                                        <span>
                                            5 Jul
                                        </span>

                                        <span>
                                            10 Jul
                                        </span>

                                        <span>
                                            15 Jul
                                        </span>

                                        <span>
                                            20 Jul
                                        </span>

                                        <span>
                                            25 Jul
                                        </span>

                                        <span>
                                            30 Jul
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* RECENT ORDERS */}

                            <div className="rounded-[12px] border border-[#e3dcd2] bg-[#fffdf8] p-5 sm:p-6">

                                <div className="flex items-center justify-between">

                                    <h2 className="font-serif text-[20px] text-[#302821]">
                                        Recent Orders
                                    </h2>

                                    <Link
                                        href="/admin/orders"
                                        className="text-[10px] font-medium text-[#754a30] hover:underline"
                                    >
                                        View All
                                    </Link>

                                </div>


                                {/* ORDERS */}

                                <div className="mt-6 space-y-5">

                                    <OrderRow
                                        id="#0012345"
                                        price="₹378"
                                        status="On Delivery"
                                        statusClass="bg-[#e7f1e5] text-[#53734d]"
                                        avatar="P"
                                    />

                                    <OrderRow
                                        id="#0013343"
                                        price="₹208"
                                        status="Delivered"
                                        statusClass="bg-[#e4efe5] text-[#4e704c]"
                                        avatar="A"
                                    />

                                    <OrderRow
                                        id="#0013343"
                                        price="₹249"
                                        status="Cancelled"
                                        statusClass="bg-[#f4e3df] text-[#a65d4a]"
                                        avatar="R"
                                    />

                                    <OrderRow
                                        id="#0013342"
                                        price="₹530"
                                        status="Pending"
                                        statusClass="bg-[#f5ead7] text-[#9a6b32]"
                                        avatar="M"
                                    />

                                </div>


                                {/* SUMMARY */}

                                <div className="mt-7 grid grid-cols-3 gap-3">

                                    <div className="rounded-[8px] bg-[#f7f2e9] p-3">

                                        <p className="text-[9px] text-[#999087]">
                                            Pending
                                        </p>

                                        <p className="mt-1.5 text-[17px] font-semibold">
                                            08
                                        </p>

                                    </div>


                                    <div className="rounded-[8px] bg-[#f7f2e9] p-3">

                                        <p className="text-[9px] text-[#999087]">
                                            Delivered
                                        </p>

                                        <p className="mt-1.5 text-[17px] font-semibold">
                                            92
                                        </p>

                                    </div>


                                    <div className="rounded-[8px] bg-[#f7f2e9] p-3">

                                        <p className="text-[9px] text-[#999087]">
                                            Cancelled
                                        </p>

                                        <p className="mt-1.5 text-[17px] font-semibold">
                                            06
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                QUICK ACTIONS
            ================================================== */}

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">

                            <QuickAction
                                href="/admin/foods"
                                title="Add Food Item"
                                description="Add a new dish to your menu"
                                icon={<FoodIcon />}
                            />

                            <QuickAction
                                href="/admin/categories"
                                title="Manage Categories"
                                description="Create or update categories"
                                icon={<CategoryIcon />}
                            />

                            <QuickAction
                                href="/admin/orders"
                                title="Manage Orders"
                                description="View and update customer orders"
                                icon={<OrderIcon />}
                            />

                        </div>

                    </div>

                </section>

            </div>

        </main>
    );
}