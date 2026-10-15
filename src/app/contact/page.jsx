"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "general",
    message: "",
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ submitting: false, submitted: false, error: "Please fill in all required fields." });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: "" });

    // Simulate reliable dispatch
    setTimeout(() => {
      setStatus({ submitting: false, submitted: true, error: "" });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "general",
        message: "",
      });
    }, 700);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] text-[#1C160F] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#C8965B]/20">
      <div className="max-w-6xl mx-auto">
        
        {/* ── Main Elevated Card ── */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#FFFFFF] border-2 border-[#F0E6D2] shadow-[0_20px_50px_rgba(40,30,15,0.06)]">
          
          {/* ── Restaurant Banner Header ── */}
          <div className="relative h-[220px] sm:h-[280px] lg:h-[340px] w-full overflow-hidden bg-[#172012]">
            <Image
              src="/assets/Warm Bistro Candlelight Background.png"
              alt="Savoré Restaurant Ambiance"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
            
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141B10]/95 via-[#141B10]/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141B10]/80 via-transparent to-transparent" />

        
         

            {/* Text Overlay on Banner */}
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-10 lg:p-14 text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F5E6CC] text-xs font-medium w-fit mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8965B]" />
                Hospitality & Guest Relations
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF7EF] max-w-2xl leading-[1.1]">
                Let&apos;s Get In Touch
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#D4CBB8] max-w-xl font-light">
                Have a question, feedback, catering inquiry, or private dining request? We are always here to assist you.
              </p>
            </div>
          </div>

          {/* ── Main Content Grid ── */}
          <div className="p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              
              {/* ── LEFT: Contact Details & Hospitality Info ── */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#876139]">
                    Direct Channels
                  </span>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#1C160F] tracking-tight">
                    Visit or Contact Savoré
                  </h2>
                  <p className="mt-2 text-sm text-[#736E65] leading-relaxed">
                    Step inside our welcoming dining room or connect with our support desk. We are delighted to serve authentic culinary memories.
                  </p>
                </div>

                {/* Info Blocks */}
                <div className="space-y-4">
                  
                  {/* Location */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7EF] border border-[#EFE5D3] hover:border-[#D4C3A3] transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#263622] text-[#F7EFDA] flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#876139]">
                        Our Location
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#292A23] leading-snug">
                        123, MG Road, Ashok Nagar, Patna, Bihar - 800001
                      </p>
                      <a
                        href="https://maps.google.com/?q=MG+Road+Patna"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#263622] hover:text-[#3B5435] hover:underline"
                      >
                        Get Directions ↗
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7EF] border border-[#EFE5D3] hover:border-[#D4C3A3] transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#263622] text-[#F7EFDA] flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#876139]">
                        Call Us Directly
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#292A23]">
                        +91 98765 43210
                      </p>
            
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7EF] border border-[#EFE5D3] hover:border-[#D4C3A3] transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#263622] text-[#F7EFDA] flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#876139]">
                        Email Support
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#292A23] truncate">
                        support@savore.com
                      </p>
                      <a
                        href="mailto:support@savore.com"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#263622] hover:text-[#3B5435] hover:underline"
                      >
                        Compose Email ↗
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7EF] border border-[#EFE5D3] hover:border-[#D4C3A3] transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#263622] text-[#F7EFDA] flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#876139]">
                        Operating Hours
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#292A23]">
                        Mon – Sun: 11:00 AM – 11:00 PM
                      </p>
                      <p className="text-xs text-[#827D74]">
                        Kitchen accepts last orders at 10:30 PM
                      </p>
                    </div>
                  </div>

                </div>

                {/* Quick Link to Menu */}
                <div className="p-5 rounded-2xl bg-[#263622] text-white flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#FAF7EF]">
                      Ready to Order Food?
                    </h4>
                    <p className="text-xs text-[#D1DAC6] mt-0.5">
                      Explore our handcrafted signature dishes online.
                    </p>
                  </div>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF7EF] text-[#263622] text-xs font-bold hover:bg-[#EAE2D0] transition-colors shrink-0"
                  >
                    Menu <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* ── RIGHT: Interactive Contact Form ── */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl sm:rounded-3xl border border-[#E7DFCF] bg-[#FAF7EF] p-6 sm:p-8 lg:p-10 shadow-[0_10px_30px_rgba(50,40,25,0.05)]">
                  
                  <div className="border-b border-[#E7DFCF] pb-5 mb-6">
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#876139]">
                      Message Desk
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#272820] mt-1">
                      Send Us a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-[#736F66] mt-1">
                      Whether you have a custom catering inquiry, table booking or suggestion, let us know below.
                    </p>
                  </div>

                  {status.submitted ? (
                    <div className="py-12 px-4 text-center space-y-4 bg-white/70 rounded-2xl border border-[#D5E1CD]">
                      <div className="w-14 h-14 mx-auto rounded-full bg-[#E5F0E1] text-[#263622] flex items-center justify-center">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <h4 className="font-serif text-2xl font-bold text-[#263622]">
                        Message Received!
                      </h4>
                      <p className="text-sm text-[#616259] max-w-md mx-auto">
                        Thank you for reaching out to Savoré. Our guest relations team has received your note and will reply promptly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus({ submitting: false, submitted: false, error: "" })}
                        className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#263622] text-white text-xs font-semibold hover:bg-[#354B30] transition-colors"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      
                      {status.error && (
                        <div className="p-3 text-xs rounded-xl bg-red-50 text-red-700 border border-red-200">
                          {status.error}
                        </div>
                      )}

                      {/* Name & Email Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#3F3E37] mb-1.5">
                            Your Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Muskan Kumari"
                            required
                            className="w-full h-11 rounded-xl border border-[#DCD4C3] bg-white px-3.5 text-sm text-[#292A23] outline-none placeholder:text-[#A8A49A] focus:border-[#263622] focus:ring-1 focus:ring-[#263622] transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#3F3E37] mb-1.5">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="e.g. muskan@example.com"
                            required
                            className="w-full h-11 rounded-xl border border-[#DCD4C3] bg-white px-3.5 text-sm text-[#292A23] outline-none placeholder:text-[#A8A49A] focus:border-[#263622] focus:ring-1 focus:ring-[#263622] transition-all"
                          />
                        </div>
                      </div>

                      {/* Phone & Subject Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#3F3E37] mb-1.5">
                            Phone Number <span className="text-[#999488] font-normal">(Optional)</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className="w-full h-11 rounded-xl border border-[#DCD4C3] bg-white px-3.5 text-sm text-[#292A23] outline-none placeholder:text-[#A8A49A] focus:border-[#263622] focus:ring-1 focus:ring-[#263622] transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#3F3E37] mb-1.5">
                            Inquiry Type
                          </label>
                          <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full h-11 rounded-xl border border-[#DCD4C3] bg-white px-3 text-sm text-[#292A23] outline-none focus:border-[#263622] focus:ring-1 focus:ring-[#263622] transition-all"
                          >
                            <option value="general">General Inquiry</option>
                            <option value="order">Online Order Support</option>
                            <option value="reservation">Table Reservation</option>
                            <option value="catering">Catering & Events</option>
                            <option value="feedback">Chef & Menu Feedback</option>
                          </select>
                        </div>
                      </div>

                      {/* Message Textarea */}
                      <div>
                        <label className="block text-xs font-semibold text-[#3F3E37] mb-1.5">
                          Your Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us how we can help you..."
                          required
                          className="w-full resize-none rounded-xl border border-[#DCD4C3] bg-white p-3.5 text-sm text-[#292A23] outline-none placeholder:text-[#A8A49A] focus:border-[#263622] focus:ring-1 focus:ring-[#263622] transition-all"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={status.submitting}
                        className="w-full h-12 rounded-xl bg-[#263622] text-[#F7EFDA] flex items-center justify-center gap-2 text-sm font-semibold hover:bg-[#34492F] active:scale-[0.99] transition-all shadow-sm disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {status.submitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-[#F7EFDA]/30 border-t-[#F7EFDA] rounded-full animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M22 2 11 13" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="m22 2-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Send Message
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-[#8D887C] text-center pt-1">
                        We respect your privacy. Your information is never shared with third parties.
                      </p>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* ── FAQ Micro-Cards ── */}
          <div className="bg-[#FAF6EC] border-t border-[#EDE3D0] p-6 sm:p-10 lg:p-14">
            <div className="max-w-2xl mb-8">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#876139]">
                Quick Help
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1C160F] mt-1">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-[#E8DFC9] shadow-xs">
                <h4 className="font-serif text-base font-bold text-[#263622]">
                  Do you accept table bookings?
                </h4>
                <p className="text-xs sm:text-sm text-[#6C6960] mt-2 leading-relaxed">
                  Yes, we accept reservations up to 7 days in advance for parties of 2 to 20 guests. Call our desk or send a note.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E8DFC9] shadow-xs">
                <h4 className="font-serif text-base font-bold text-[#263622]">
                  What are your delivery zones?
                </h4>
                <p className="text-xs sm:text-sm text-[#6C6960] mt-2 leading-relaxed">
                  We deliver freshly prepared meals across Patna within a 12 km radius. Express delivery typically arrives in 30–45 mins.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E8DFC9] shadow-xs">
                <h4 className="font-serif text-base font-bold text-[#263622]">
                  Are catering services available?
                </h4>
                <p className="text-xs sm:text-sm text-[#6C6960] mt-2 leading-relaxed">
                  Yes, we cater corporate events, birthdays, and private parties with customized multi-course menus.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}