"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import IconButton from "@/components/ui/IconButton";
import {
  CartIcon,
  UserIcon,
  SearchIcon,
  CloseIcon,
} from "@/components/ui/Icons";
import Button from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change (idiomatic React render-time state adjustment)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }

  // Don't render customer navbar on /admin routes if in admin mode
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) {
    return null; // Admin has its own AdminHeader & AdminSidebar
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7EF]/95 backdrop-blur-md shadow-sm border-b border-[#61543C]/20 py-3"
            : "bg-[#FAF7EF]/90 backdrop-blur-xs border-b border-[#61543C]/15 py-4"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* 1. Brand Logo */}
            <Link href="/" className="flex flex-col select-none group">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#172012] group-hover:text-[#AE5521] transition-colors">
                Savoré
              </span>
              <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.25em] font-semibold text-[#83867C] uppercase">
                Restaurant & Kitchen
              </span>
            </Link>

            {/* 2. Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all relative ${
                      isActive
                        ? "text-[#172012] bg-[#EDE2CE]/70"
                        : "text-[#61543C] hover:text-[#172012] hover:bg-[#EDE2CE]/40"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#C8965B]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* 3. Header Action Icons & CTA */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Toggle */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#61543C] hover:text-[#172012] hover:bg-[#EDE2CE]/50 transition-colors"
                aria-label="Toggle search"
              >
                <SearchIcon className="w-4 h-4" />
              </button>

              {/* Cart Button */}
              <IconButton
                href="/cart"
                size="sm"
                badgeCount={totalCount}
                ariaLabel="View Cart"
              >
                <CartIcon className="w-4 h-4" />
              </IconButton>

              {/* My Orders / Account Button */}
              <IconButton
                href="/orders"
                size="sm"
                ariaLabel="My Orders"
                className="hidden sm:inline-flex"
              >
                <UserIcon className="w-4 h-4" />
              </IconButton>

              {/* Order Online CTA */}
              <Button
                href="/menu"
                variant="primary"
                size="sm"
                className="hidden md:inline-flex"
              >
                Order Online
              </Button>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#1C160F] hover:bg-[#EDE2CE]/60 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? (
                  <CloseIcon className="w-6 h-6" />
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar Flyout */}
          {searchOpen && (
            <div className="pt-3 pb-2 border-t border-[#61543C]/15 mt-3 animate-in fade-in slide-in-from-top-2 duration-200">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    router.push(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
                className="relative flex items-center"
              >
                <SearchIcon className="absolute left-4 w-4 h-4 text-[#83867C]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search signature dishes, artisanal pizzas, pastas..."
                  autoFocus
                  className="w-full bg-[#FCFAF5] border border-[#61543C]/25 text-[#1C160F] text-sm pl-11 pr-24 py-2.5 rounded-full focus:outline-none focus:border-[#C8965B] focus:ring-2 focus:ring-[#C8965B]/20"
                />
                <button
                  type="submit"
                  className="absolute right-2 px-4 py-1 text-xs font-bold rounded-full bg-[#172012] text-white hover:bg-[#263F1B]"
                >
                  Search
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            className="fixed inset-0 bg-[#0D130B]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-[65px] left-0 right-0 bg-[#FAF7EF] border-b border-[#61543C]/20 p-6 shadow-xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#172012] text-white"
                        : "text-[#1C160F] hover:bg-[#EDE2CE]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <hr className="my-3 border-[#61543C]/15" />

              <div className="flex flex-col gap-3 pt-2">
                <Link
                  href="/orders"
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1C160F] rounded-xl hover:bg-[#EDE2CE]"
                >
                  <UserIcon className="w-4 h-4 text-[#C8965B]" />
                  <span>My Orders & Tracking</span>
                </Link>

                <Button
                  href="/menu"
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                >
                  Order Online
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}