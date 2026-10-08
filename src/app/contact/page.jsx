"use client";

import Link from "next/link";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#f5efe1] text-[#292a23] overflow-hidden">

            {/* Main Card */}
            <div className="max-w-[1190px] mx-auto px-4 py-4">

                <div className="relative overflow-hidden rounded-[18px] bg-[#fbf7ed] shadow-[0_15px_50px_rgba(53,45,28,0.12)]">

                    {/* ================= NAVBAR ================= */}
                    <header className="h-[65px] px-6 lg:px-10 flex items-center justify-between border-b border-[#e8dfce]">

                        {/* Logo */}
                        <Link
                            href="/"
                            className="font-serif text-[20px] tracking-[-0.04em] text-[#606543]"
                        >
                            Savoré
                        </Link>

                        {/* Menu */}
                        <nav className="hidden sm:flex items-center gap-7 text-[9px]">
                            <Link href="/" className="hover:text-[#69704a]">
                                Home
                            </Link>

                            <Link href="/menu" className="hover:text-[#69704a]">
                                Menu
                            </Link>

                            <Link href="/about" className="hover:text-[#69704a]">
                                About
                            </Link>

                            <Link href="/gallery" className="hover:text-[#69704a]">
                                Gallery
                            </Link>

                            <Link
                                href="/contact"
                                className="font-semibold text-[#69704a]"
                            >
                                Contact
                            </Link>
                        </nav>

                        {/* Icons */}
                        <div className="flex items-center gap-2">

                            <button className="w-7 h-7 rounded-full border border-[#ddd5c4] bg-white flex items-center justify-center">
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <circle cx="10.8" cy="10.8" r="6" />
                                    <path d="M15.5 15.5L20 20" />
                                </svg>
                            </button>

                            <button className="w-7 h-7 rounded-full border border-[#ddd5c4] bg-white flex items-center justify-center">
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <circle cx="12" cy="8" r="3" />
                                    <path d="M5.5 20c.8-3.5 3-5.2 6.5-5.2s5.7 1.7 6.5 5.2" />
                                </svg>
                            </button>

                        </div>
                    </header>


                    {/* ================= RESTAURANT IMAGE ================= */}
                    <div className="relative h-[190px] sm:h-[220px] lg:h-[245px] overflow-hidden">

                        <img
                            src="/contact/restaurant-interior.png"
                            alt="Savoré Restaurant"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* Top Right Decoration */}
                        <img
                            src="/contact/top-right-plant.png"
                            alt=""
                            className="absolute right-0 top-0 w-[270px] max-w-[48%] z-10"
                        />

                    </div>


                    {/* ================= CONTENT ================= */}
                    <section className="px-6 sm:px-10 lg:px-[68px] pb-12">

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">


                            {/* ================= LEFT ================= */}
                            <div className="pt-6">

                                <p className="font-serif text-[12px] font-semibold text-[#777b54]">
                                    Contact
                                </p>

                                <h1 className="mt-2 font-serif text-[38px] sm:text-[43px] leading-[0.93] tracking-[-0.045em] text-[#272820]">
                                    Let&apos;s Get
                                    <br />
                                    In Touch
                                </h1>

                                <p className="mt-4 text-[10px] sm:text-[11px] leading-[1.55] text-[#716f66]">
                                    We&apos;d love to hear from you. Reach out
                                    <br className="hidden sm:block" />
                                    for feedback, queries or special requests.
                                </p>


                                {/* Contact Information */}
                                <div className="mt-7 space-y-5">

                                    {/* Location */}
                                    <div className="flex items-start gap-3">

                                        <div className="w-[37px] h-[37px] rounded-full bg-[#5d6242] text-white flex items-center justify-center shrink-0">
                                            <svg
                                                className="w-[17px] h-[17px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                                                <circle cx="12" cy="10" r="2.5" />
                                            </svg>
                                        </div>

                                        <div>
                                            <h3 className="text-[10px] font-semibold">
                                                Our Location
                                            </h3>

                                            <p className="mt-1 text-[9px] text-[#77766d]">
                                                123, MG Road, Patna, Bihar
                                            </p>
                                        </div>

                                    </div>


                                    {/* Phone */}
                                    <div className="flex items-start gap-3">

                                        <div className="w-[37px] h-[37px] rounded-full bg-[#5d6242] text-white flex items-center justify-center shrink-0">
                                            <svg
                                                className="w-[17px] h-[17px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M6.7 3.8L9.3 3a1.5 1.5 0 0 1 1.8.9l1.1 3a1.5 1.5 0 0 1-.4 1.6L10.2 10a13.3 13.3 0 0 0 3.8 3.8l1.5-1.6a1.5 1.5 0 0 1 1.6-.4l3 1.1a1.5 1.5 0 0 1 .9 1.8l-.8 2.6a2.2 2.2 0 0 1-2.4 1.6A16.9 16.9 0 0 1 5.1 6.2a2.2 2.2 0 0 1 1.6-2.4Z" />
                                            </svg>
                                        </div>

                                        <div>
                                            <h3 className="text-[10px] font-semibold">
                                                Call Us
                                            </h3>

                                            <p className="mt-1 text-[9px] text-[#77766d]">
                                                +91 98765 43210
                                            </p>
                                        </div>

                                    </div>


                                    {/* Email */}
                                    <div className="flex items-start gap-3">

                                        <div className="w-[37px] h-[37px] rounded-full bg-[#5d6242] text-white flex items-center justify-center shrink-0">
                                            <svg
                                                className="w-[17px] h-[17px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <rect
                                                    x="3.5"
                                                    y="5.5"
                                                    width="17"
                                                    height="13"
                                                    rx="2"
                                                />
                                                <path d="m5 7 7 5 7-5" />
                                            </svg>
                                        </div>

                                        <div>
                                            <h3 className="text-[10px] font-semibold">
                                                Email Us
                                            </h3>

                                            <p className="mt-1 text-[9px] text-[#77766d]">
                                                support@savore.com
                                            </p>
                                        </div>

                                    </div>


                                    {/* Working Hours */}
                                    <div className="flex items-start gap-3">

                                        <div className="w-[37px] h-[37px] rounded-full bg-[#5d6242] text-white flex items-center justify-center shrink-0">
                                            <svg
                                                className="w-[17px] h-[17px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle cx="12" cy="12" r="8.5" />
                                                <path d="M12 7v5l3.2 2" />
                                            </svg>
                                        </div>

                                        <div>
                                            <h3 className="text-[10px] font-semibold">
                                                Working Hours
                                            </h3>

                                            <p className="mt-1 text-[9px] text-[#77766d]">
                                                Mon - Sun: 11:00 AM - 11:00 PM
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* ================= FORM ================= */}
                            <div className="relative lg:-mt-[82px] z-20">

                                <div className="rounded-[15px] border border-[#e7dfcf] bg-[#fffdf8] p-5 sm:p-6 lg:p-7 shadow-[0_15px_35px_rgba(62,53,34,0.13)]">

                                    <h2 className="font-serif text-[18px] font-semibold text-[#282a22]">
                                        Send Us a Message
                                    </h2>

                                    <form
                                        className="mt-5 space-y-3"
                                        onSubmit={(e) => e.preventDefault()}
                                    >

                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full h-[38px] rounded-[5px] border border-[#e5dfd4] bg-[#fffefa] px-3 text-[10px] outline-none placeholder:text-[#aaa89f] focus:border-[#68704a]"
                                        />

                                        <input
                                            type="email"
                                            placeholder="Email"
                                            className="w-full h-[38px] rounded-[5px] border border-[#e5dfd4] bg-[#fffefa] px-3 text-[10px] outline-none placeholder:text-[#aaa89f] focus:border-[#68704a]"
                                        />

                                        <textarea
                                            rows="4"
                                            placeholder="Message"
                                            className="w-full resize-none rounded-[5px] border border-[#e5dfd4] bg-[#fffefa] px-3 py-3 text-[10px] outline-none placeholder:text-[#aaa89f] focus:border-[#68704a]"
                                        />

                                        <button
                                            type="submit"
                                            className="w-full h-[38px] rounded-[5px] bg-[#263622] text-white flex items-center justify-center gap-2 text-[10px] font-semibold hover:bg-[#35482f] transition"
                                        >

                                            <svg
                                                className="w-[14px] h-[14px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M21 3 14 21l-3.2-7.2L3 10.5 21 3Z" />
                                                <path d="m10.5 13.8 4.4-4.4" />
                                            </svg>

                                            Send Message

                                        </button>

                                    </form>

                                </div>

                            </div>

                        </div>

                    </section>

                </div>

            </div>

        </main>
    );
}