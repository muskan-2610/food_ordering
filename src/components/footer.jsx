"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";

export default function Footer() {
  const pathname = usePathname();

  // Hide on admin screens
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#1C160F] text-[#FAF7EF] border-t border-[#61543C]/30 pt-16 pb-12 mt-auto">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-[#61543C]/30">
          {/* Column 1: Brand & Philosophy */}
          <div className="flex flex-col">
            <Link href="/" className="mb-4">
              <span className="font-serif text-3xl font-bold tracking-tight text-[#FAF7EF] hover:text-[#C8965B] transition-colors">
                Savoré
              </span>
              <span className="block font-sans text-[9px] tracking-[0.25em] font-semibold text-[#D9BB95] uppercase mt-1">
                Restaurant & Kitchen
              </span>
            </Link>
            <p className="text-xs text-[#E5DFD2]/80 leading-relaxed mb-6 max-w-sm">
              A celebration of authentic recipes, farm-fresh ingredients, and handcrafted culinary mastery. Prepared with devotion, served with elegance.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#263F1B] text-[#D9BB95] border border-[#C8965B]/30">
                Single Restaurant Kitchen
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-[#D9BB95] mb-4">
              Explore Savoré
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E5DFD2]/80">
              <li>
                <Link href="/" className="hover:text-[#C8965B] transition-colors">
                  Home & Today&apos;s Specials
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#C8965B] transition-colors">
                  Full Culinary Menu
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-[#C8965B] transition-colors">
                  Browse by Category
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C8965B] transition-colors">
                  Culinary Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C8965B] transition-colors">
                  Our Story & Heritage
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#C8965B] transition-colors">
                  Track Existing Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Dining */}
          <div>
            <h4 className="font-serif text-lg font-bold text-[#D9BB95] mb-4">
              Kitchen & Service Hours
            </h4>
            <div className="space-y-3 text-xs text-[#E5DFD2]/80">
              <div>
                <span className="block font-semibold text-[#FAF7EF]">
                  Monday – Friday
                </span>
                <span>11:00 AM – 11:00 PM</span>
              </div>
              <div>
                <span className="block font-semibold text-[#FAF7EF]">
                  Saturday – Sunday
                </span>
                <span>10:30 AM – 11:30 PM</span>
              </div>
              <div className="pt-2">
                <span className="block text-[11px] text-[#C8965B] font-bold uppercase tracking-wider">
                  Payment Accepted
                </span>
                <span className="text-[11px] text-[#E5DFD2]/70">
                  Cash on Delivery & Instant UPI
                </span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Location */}
          <div>
            <h4 className="font-serif text-lg font-bold text-[#D9BB95] mb-4">
              Visit & Inquiries
            </h4>
            <div className="space-y-2.5 text-xs text-[#E5DFD2]/80">
              <p className="leading-relaxed">
                42 Heritage Boulevard, Gourmet Quarter,
                Culinary District — 560001
              </p>
              <p>
                <span className="text-[#D9BB95] font-semibold">Orders:</span> +91 (80) 4567 8900
              </p>
              <p>
                <span className="text-[#D9BB95] font-semibold">Email:</span> reservations@savorekitchen.com
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center text-xs font-bold text-[#C8965B] hover:text-white transition-colors"
                >
                  View Location & Contact Form →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5DFD2]/60">
          <p>© 2026 Savoré Restaurant & Kitchen. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-[#D9BB95] transition-colors">
              Privacy & Quality Pledge
            </Link>
            <span className="text-[#61543C]">•</span>
            <Link
              href="/admin/login"
              className="text-[#D9BB95]/70 hover:text-[#D9BB95] transition-colors font-medium"
            >
              Staff Portal
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}