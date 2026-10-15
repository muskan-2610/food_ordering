"use client";

import Link from "next/link";
import { useState } from "react";

export default function AdminLoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <main className="min-h-screen bg-[#f3eee4] flex items-center justify-center px-4 py-8">

            {/* ================= MAIN ADMIN CARD ================= */}
            <div className="w-full max-w-[1050px] min-h-auto lg:min-h-[620px] grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[20px] sm:rounded-[28px] border border-[#dfd2bf] bg-[#fffdf8] shadow-[0_25px_70px_rgba(70,48,28,0.12)]">

                {/* ================= LEFT BRAND PANEL ================= */}
                <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#3f2b20] p-12 text-[#fffaf1]">

                    {/* Decorative circles */}
                    <div className="absolute -top-24 -left-24 w-[280px] h-[280px] rounded-full border border-[#a88968]/30" />
                    <div className="absolute -bottom-32 -right-24 w-[330px] h-[330px] rounded-full border border-[#a88968]/25" />

                    {/* Small decorative shape */}
                    <div className="absolute top-[115px] right-[80px] w-3 h-3 rounded-full bg-[#b69a72]" />

                    {/* Brand */}
                    <div className="relative z-10">

                        <Link
                            href="/"
                            className="font-serif text-[52px] leading-none tracking-[-0.05em] text-[#f8efe1]"
                        >
                            Savoré
                        </Link>

                        <p className="mt-2 text-[11px] tracking-[0.2em] text-[#d2c1ab]">
                            RESTAURANT &amp; KITCHEN
                        </p>

                    </div>

                    {/* Center Content */}
                    <div className="relative z-10 max-w-[380px]">

                        <div className="mb-6 flex h-[58px] w-[58px] items-center justify-center rounded-[17px] bg-[#6b4730] border border-[#8d694d]">

                            <svg
                                viewBox="0 0 24 24"
                                className="w-7 h-7"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <rect
                                    x="5"
                                    y="10"
                                    width="14"
                                    height="10"
                                    rx="2"
                                />

                                <path d="M8 10V7a4 4 0 0 1 8 0v3" />

                                <circle
                                    cx="12"
                                    cy="15"
                                    r="1"
                                />
                            </svg>

                        </div>

                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#bda990]">
                            Private Administration
                        </p>

                        <h2 className="mt-4 font-serif text-[42px] leading-[1] tracking-[-0.04em] text-[#fffaf1]">
                            Welcome to
                            <br />
                            Savoré Admin
                        </h2>

                        <p className="mt-5 max-w-[330px] text-[13px] leading-[1.7] text-[#d1c4b4]">
                            Manage your restaurant, menu, orders and
                            customer experience from one elegant workspace.
                        </p>

                    </div>

                    {/* Footer */}
                    <div className="relative z-10 flex items-center justify-between text-[10px] text-[#bda990]">

                        <span>
                            Savoré Restaurant &amp; Kitchen
                        </span>

                        <span>
                            Admin Portal
                        </span>

                    </div>

                </div>


                {/* ================= RIGHT LOGIN PANEL ================= */}
                <div className="flex items-center justify-center px-4 py-8 sm:px-10 lg:px-14">

                    <div className="w-full max-w-[410px]">

                        {/* Mobile Logo */}
                        <div className="lg:hidden text-center mb-6 sm:mb-9">

                            <Link
                                href="/"
                                className="font-serif text-[38px] sm:text-[48px] leading-none tracking-[-0.05em] text-[#4d2f1e]"
                            >
                                Savoré
                            </Link>

                            <p className="mt-2 text-[10px] tracking-[0.18em] text-[#756b62]">
                                RESTAURANT &amp; KITCHEN
                            </p>

                        </div>


                        {/* Heading */}
                        <div>

                            <div className="inline-flex items-center gap-2 rounded-full bg-[#f0e7da] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#70472d]">

                                <span className="h-1.5 w-1.5 rounded-full bg-[#70472d]" />

                                Admin Portal

                            </div>

                            <h1 className="mt-4 sm:mt-5 font-serif text-[30px] sm:text-[42px] leading-[1.1] sm:leading-[1] tracking-[-0.04em] text-[#251a14]">
                                Admin Login
                            </h1>

                            <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-[14px] leading-[1.6] text-[#77716b]">
                                Sign in to manage your Savoré restaurant
                                operations.
                            </p>

                        </div>


                        {/* ================= FORM ================= */}
                        <form
                            onSubmit={handleSubmit}
                            className="mt-8"
                        >

                            {/* EMAIL */}
                            <div>

                                <label
                                    htmlFor="adminEmail"
                                    className="mb-2 block text-[14px] font-medium text-[#30251f]"
                                >
                                    Email Address
                                </label>

                                <div className="relative">

                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#654733]">

                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                        >
                                            <rect
                                                x="3"
                                                y="5"
                                                width="18"
                                                height="14"
                                                rx="2"
                                            />

                                            <path d="m4 7 8 6 8-6" />
                                        </svg>

                                    </div>

                                    <input
                                        id="adminEmail"
                                        type="email"
                                        placeholder="Enter admin email"
                                        className="
                      h-[58px]
                      w-full
                      rounded-[12px]
                      border border-[#ddd3c6]
                      bg-[#fff]
                      pl-[54px]
                      pr-4
                      text-[14px]
                      text-[#30251f]
                      outline-none
                      placeholder:text-[#99918a]
                      focus:border-[#765039]
                      focus:ring-2
                      focus:ring-[#765039]/10
                    "
                                    />

                                </div>

                            </div>


                            {/* PASSWORD */}
                            <div className="mt-5">

                                <label
                                    htmlFor="adminPassword"
                                    className="mb-2 block text-[14px] font-medium text-[#30251f]"
                                >
                                    Password
                                </label>

                                <div className="relative">

                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#654733]">

                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                        >
                                            <rect
                                                x="5"
                                                y="10"
                                                width="14"
                                                height="10"
                                                rx="2"
                                            />

                                            <path d="M8 10V7a4 4 0 0 1 8 0v3" />

                                            <circle
                                                cx="12"
                                                cy="15"
                                                r="1"
                                            />
                                        </svg>

                                    </div>

                                    <input
                                        id="adminPassword"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        className="
                      h-[58px]
                      w-full
                      rounded-[12px]
                      border border-[#ddd3c6]
                      bg-[#fff]
                      pl-[54px]
                      pr-[55px]
                      text-[14px]
                      text-[#30251f]
                      outline-none
                      placeholder:text-[#99918a]
                      focus:border-[#765039]
                      focus:ring-2
                      focus:ring-[#765039]/10
                    "
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#654733] hover:opacity-60"
                                    >
                                        {showPassword ? (
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="h-5 w-5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                            >
                                                <path d="M3 3l18 18" />
                                                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                                <path d="M9.9 4.3A10.8 10.8 0 0 1 12 4c5 0 8.8 4 10 8a12.8 12.8 0 0 1-3.3 5.1" />
                                                <path d="M6.2 6.2A12.5 12.5 0 0 0 2 12c1.2 4 5 8 10 8 1.2 0 2.3-.2 3.3-.6" />
                                            </svg>
                                        ) : (
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="h-5 w-5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                            >
                                                <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                                                <circle cx="12" cy="12" r="2.8" />
                                            </svg>
                                        )}
                                    </button>

                                </div>

                            </div>


                            {/* REMEMBER + FORGOT */}
                            <div className="mt-5 flex items-center justify-between">

                                <button
                                    type="button"
                                    onClick={() => setRemember(!remember)}
                                    className="flex items-center gap-2.5"
                                >

                                    <span
                                        className={`flex h-[21px] w-[21px] items-center justify-center rounded-[5px] border transition ${remember
                                                ? "border-[#6b4730] bg-[#6b4730] text-white"
                                                : "border-[#cfc5b9] bg-white"
                                            }`}
                                    >
                                        {remember && (
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="h-3.5 w-3.5"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                            >
                                                <path d="m5 12 4 4L19 6" />
                                            </svg>
                                        )}
                                    </span>

                                    <span className="text-[13px] text-[#55504b]">
                                        Remember me
                                    </span>

                                </button>


                                <Link
                                    href="/admin/forgot-password"
                                    className="text-[13px] font-medium text-[#75482d] underline underline-offset-2 hover:text-[#4e2e1e]"
                                >
                                    Forgot Password?
                                </Link>

                            </div>


                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                className="
                  mt-7
                  flex
                  h-[59px]
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-[12px]
                  bg-[#513523]
                  text-[16px]
                  font-semibold
                  text-white
                  shadow-[0_8px_20px_rgba(81,53,35,0.15)]
                  transition
                  hover:bg-[#412a1d]
                  active:scale-[0.99]
                "
                            >

                                <span>
                                    Sign In to Admin
                                </span>

                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <path d="M5 12h13" />
                                    <path d="m13 6 6 6-6 6" />
                                </svg>

                            </button>


                            {/* SECURITY NOTE */}
                            <div className="mt-7 flex items-start gap-3 rounded-[11px] border border-[#e6dccf] bg-[#faf6ef] p-3.5">

                                <div className="mt-0.5 text-[#745039]">

                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                    >
                                        <path d="M12 3 19 6v5c0 4.7-3 8.2-7 10-4-1.8-7-5.3-7-10V6l7-3Z" />
                                        <path d="m9 12 2 2 4-4" />
                                    </svg>

                                </div>

                                <p className="text-[11px] leading-[1.5] text-[#777068]">
                                    This is a secure area for authorized
                                    Savoré administrators only.
                                </p>

                            </div>


                            {/* BACK TO WEBSITE */}
                            <div className="mt-7 text-center">

                                <Link
                                    href="/"
                                    className="text-[12px] text-[#776f68] hover:text-[#4f3626] transition"
                                >
                                    ← Back to Savoré Website
                                </Link>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </main>
    );
}