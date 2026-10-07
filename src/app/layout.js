import React, { Suspense } from "react";
import { Playfair_Display, Inter, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { CartProvider } from "@/context/CartContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Savoré | Restaurant & Kitchen",
  description: "A culinary journey beyond ordinary. Authentic, handcrafted single-restaurant food ordering.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF8F1] text-[#1C160F] font-sans selection:bg-[#C8965B]/20 selection:text-[#172012]">
        <CartProvider>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main className="flex-1">
            {children}
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </CartProvider>
      </body>
    </html>
  );
}
