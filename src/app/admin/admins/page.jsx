"use client";

import Link from "next/link";
import { useState } from "react";

/* =========================================================
   ADMIN DATA
========================================================= */

const initialAdmins = [
    {
        id: 1,
        name: "Muskan Kumari",
        email: "admin@savore.com",
        role: "Super Admin",
        status: "Active",
        avatar: "M",
    },
    {
        id: 2,
        name: "Rahul Singh",
        email: "rahul@savore.com",
        role: "Manager",
        status: "Active",
        avatar: "R",
    },
    {
        id: 3,
        name: "Priya Verma",
        email: "priya@savore.com",
        role: "Manager",
        status: "Active",
        avatar: "P",
    },
    {
        id: 4,
        name: "Aman Kumar",
        email: "aman@savore.com",
        role: "Staff",
        status: "Inactive",
        avatar: "A",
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


/* =========================================================
   ROLE BADGE
========================================================= */

function RoleBadge({ role }) {
    const styles = {
        "Super Admin": "bg-[#eee1d2] text-[#765033]",
        Manager: "bg-[#e5ece1] text-[#55704f]",
        Staff: "bg-[#ebe8e3] text-[#706a63]",
    };

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1.5 text-[9px] font-semibold whitespace-nowrap ${styles[role] || "bg-[#eee8df] text-[#70665e]"
                }`}
        >
            {role}
        </span>
    );
}


/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({ status }) {
    const active = status === "Active";

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1.5 text-[9px] font-semibold ${active
                ? "bg-[#e4f0e2] text-[#50734d]"
                : "bg-[#f0e5df] text-[#95604f]"
                }`}
        >
            {status}
        </span>
    );
}


/* =========================================================
   MAIN PAGE
========================================================= */

export default function ManageAdminsPage() {
    const [admins, setAdmins] = useState(initialAdmins);
    const [search, setSearch] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const filteredAdmins = admins.filter((admin) => {
        const searchText = search.toLowerCase();

        return (
            admin.name.toLowerCase().includes(searchText) ||
            admin.email.toLowerCase().includes(searchText) ||
            admin.role.toLowerCase().includes(searchText)
        );
    });

    const deleteAdmin = (id) => {
        setAdmins((current) =>
            current.filter((admin) => admin.id !== id)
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
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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


                            {/* ACTIVE */}

                            <Link
                                href="/admin/admins"
                                className="flex items-center gap-3 rounded-[8px] bg-[#61422f] px-3.5 py-3 text-[12px] font-semibold text-white"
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
            MAIN CONTENT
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
                                    Savoré / Admin / Admin Management
                                </p>

                                <h1 className="mt-1 font-serif text-[20px] sm:text-[25px] leading-none text-[#302821] truncate">
                                    Manage Admins
                                </h1>

                            </div>

                        </div>


                        <div className="flex items-center gap-3 shrink-0">

                            {/* SEARCH */}

                            <div className="hidden sm:flex h-10 w-[175px] items-center gap-2.5 rounded-full border border-[#ded7cd] bg-white px-4 text-[#756c63]">

                                <SearchIcon />

                                <input
                                    type="text"
                                    placeholder="Search admins..."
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

                        {/* TITLE + ADD BUTTON */}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>

                                <h2 className="font-serif text-[21px] sm:text-[23px] text-[#302821]">
                                    Admin Management
                                </h2>

                                <p className="mt-1.5 text-[11px] text-[#958c84]">
                                    Add, edit and manage administrator accounts.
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
                                Add New Admin
                            </button>

                        </div>


                        {/* =================================================
                SUMMARY
            ================================================== */}

                        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

                            {/* TOTAL */}

                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Total Admins
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#332a24]">
                                    {admins.length}
                                </p>

                            </div>


                            {/* ACTIVE */}

                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Active Admins
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#55744f]">
                                    {
                                        admins.filter(
                                            (admin) =>
                                                admin.status === "Active"
                                        ).length
                                    }
                                </p>

                            </div>


                            {/* MANAGERS */}

                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Managers
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#765033]">
                                    {
                                        admins.filter(
                                            (admin) =>
                                                admin.role === "Manager"
                                        ).length
                                    }
                                </p>

                            </div>


                            {/* STAFF */}

                            <div className="rounded-[11px] border border-[#e3dcd2] bg-[#fffdf8] p-3.5 sm:p-4">

                                <p className="text-[10px] text-[#918981]">
                                    Staff
                                </p>

                                <p className="mt-2 text-[20px] sm:text-[24px] font-semibold text-[#706a63]">
                                    {
                                        admins.filter(
                                            (admin) =>
                                                admin.role === "Staff"
                                        ).length
                                    }
                                </p>

                            </div>

                        </div>


                        {/* =================================================
                ADMIN TABLE
            ================================================== */}

                        <div className="mt-6 overflow-hidden rounded-[12px] border border-[#e1d9ce] bg-[#fffdf8]">
                            <div className="overflow-x-auto scrollbar-thin">
                                <div className="min-w-0 md:min-w-[620px]">

                                    {/* TABLE HEADER */}

                                    <div
                                        className="
                  hidden
                  md:grid
                  grid-cols-[1.7fr_1.7fr_1fr_100px_90px]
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
                                            Admin
                                        </span>

                                        <span>
                                            Email
                                        </span>

                                        <span>
                                            Role
                                        </span>

                                        <span>
                                            Status
                                        </span>

                                        <span className="text-right">
                                            Action
                                        </span>

                                    </div>


                                    {/* ADMIN ROWS */}

                                    {filteredAdmins.map((admin) => (

                                        <div
                                            key={admin.id}
                                            className="
                    grid
                    grid-cols-1
                    md:grid-cols-[1.7fr_1.7fr_1fr_100px_90px]
                    gap-3
                    md:gap-4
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

                                            {/* ADMIN */}

                                            <div className="flex items-center gap-3">

                                                <div className="w-11 h-11 shrink-0 rounded-full bg-[#e8ddd0] text-[#684833] flex items-center justify-center text-[12px] font-semibold">
                                                    {admin.avatar}
                                                </div>

                                                <div>

                                                    <p className="text-[12px] font-semibold text-[#3a3029]">
                                                        {admin.name}
                                                    </p>

                                                    <p className="mt-1 text-[9px] text-[#9a9189]">
                                                        Administrator
                                                    </p>

                                                </div>

                                            </div>


                                            {/* EMAIL */}

                                            <div>

                                                <span className="text-[11px] text-[#696159] break-all">
                                                    {admin.email}
                                                </span>

                                            </div>


                                            {/* ROLE */}

                                            <div>

                                                <RoleBadge role={admin.role} />

                                            </div>


                                            {/* STATUS */}

                                            <div>

                                                <StatusBadge status={admin.status} />

                                            </div>


                                            {/* ACTIONS */}

                                            <div className="flex items-center justify-start md:justify-end gap-2">

                                                <button
                                                    type="button"
                                                    title="Edit Admin"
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


                                                <button
                                                    type="button"
                                                    title="Delete Admin"
                                                    onClick={() =>
                                                        deleteAdmin(admin.id)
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

                                    {filteredAdmins.length === 0 && (

                                        <div className="py-16 text-center">

                                            <p className="font-serif text-[22px] text-[#54483f]">
                                                No admins found
                                            </p>

                                            <p className="mt-2 text-[11px] text-[#999087]">
                                                Try searching for another admin.
                                            </p>

                                        </div>

                                    )}

                                </div>
                            </div>
                        </div>


                        {/* FOOTER */}

                        <div className="mt-5 flex items-center justify-between">

                            <p className="text-[10px] text-[#948a82]">
                                Showing {filteredAdmins.length} of{" "}
                                {admins.length} admins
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