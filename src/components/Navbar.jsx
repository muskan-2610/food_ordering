"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    if (profileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileOpen]);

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

              {/* Profile / Account Dropdown */}
              <div className="relative hidden sm:block" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-label="Account menu"
                  aria-expanded={profileOpen}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#61543C] hover:text-[#172012] hover:bg-[#EDE2CE]/50 transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-[calc(100%+8px)] w-[190px] rounded-[14px] border border-[#E0D4BE] bg-[#FFFDF8] shadow-[0_8px_30px_rgba(70,48,28,0.13)] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">

                    {/* Dropdown header */}
                    <div className="px-4 pt-3.5 pb-2.5 border-b border-[#EDE2CE]">
                      <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#9A8C78]">
                        My Account
                      </p>
                    </div>

                    {/* Options */}
                    <div className="py-1.5">
                      <Link
                        href="/login"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-[#2B1F14] hover:bg-[#F5EFE4] transition-colors"
                      >
                        {/* Lock icon */}
                        <svg className="w-4 h-4 text-[#C8965B] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <rect x="5" y="10" width="14" height="10" rx="2"/>
                          <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
                        </svg>
                        Login
                      </Link>

                      <Link
                        href="/signup"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-[#2B1F14] hover:bg-[#F5EFE4] transition-colors"
                      >
                        {/* User-plus icon */}
                        <svg className="w-4 h-4 text-[#C8965B] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <circle cx="9" cy="8" r="3"/>
                          <path d="M3.8 19c.6-3.1 2.3-4.7 5.2-4.7s4.6 1.6 5.2 4.7"/>
                          <path d="M17 11v6M14 14h6"/>
                        </svg>
                        Create Account
                      </Link>

                      <div className="my-1 mx-3 h-px bg-[#EDE2CE]" />

                      <Link
                        href="/orders"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-[#2B1F14] hover:bg-[#F5EFE4] transition-colors"
                      >
                        {/* Orders icon */}
                        <svg className="w-4 h-4 text-[#C8965B] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path d="M9 11l3 3L22 4"/>
                          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                        </svg>
                        My Orders
                      </Link>
                    </div>
                  </div>
                )}
              </div>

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

              <div className="flex flex-col gap-1 pt-2">
                <p className="px-4 pb-1 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#9A8C78]">
                  My Account
                </p>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1C160F] rounded-xl hover:bg-[#EDE2CE]"
                >
                  <svg className="w-4 h-4 text-[#C8965B] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect x="5" y="10" width="14" height="10" rx="2"/>
                    <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
                  </svg>
                  <span>Login</span>
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1C160F] rounded-xl hover:bg-[#EDE2CE]"
                >
                  <svg className="w-4 h-4 text-[#C8965B] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3"/>
                    <path d="M3.8 19c.6-3.1 2.3-4.7 5.2-4.7s4.6 1.6 5.2 4.7"/>
                    <path d="M17 11v6M14 14h6"/>
                  </svg>
                  <span>Create Account</span>
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1C160F] rounded-xl hover:bg-[#EDE2CE]"
                >
                  <UserIcon className="w-4 h-4 text-[#C8965B]" />
                  <span>My Orders & Tracking</span>
                </Link>

                <div className="pt-2">
                  <Button
                    href="/menu"
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                  >
                    Order Online
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}