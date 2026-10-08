"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <main className="min-h-screen bg-[#faf8f3] flex items-center justify-center px-4 py-8">

            {/* ================= MAIN CARD ================= */}
            <div
                className="
          w-full max-w-[550px]
          rounded-[25px]
          border border-[#e5d7c5]
          bg-[#fffdf8]
          px-7 py-8
          sm:px-10 sm:py-9
          md:px-[37px] md:py-[32px]
          shadow-[0_8px_35px_rgba(92,57,31,0.07)]
        "
            >

                {/* ================= BRAND ================= */}
                <div className="text-center">

                    <Link
                        href="/"
                        className="
              block
              font-serif
              text-[48px]
              sm:text-[53px]
              leading-none
              tracking-[-0.05em]
              text-[#4d2f1e]
            "
                    >
                        Savoré
                    </Link>

                    <p
                        className="
              mt-2
              text-[11px]
              sm:text-[12px]
              tracking-[0.16em]
              font-medium
              text-[#6c625a]
            "
                    >
                        RESTAURANT &amp; KITCHEN
                    </p>

                </div>


                {/* ================= HEADING ================= */}
                <div className="text-center mt-8">

                    <h1
                        className="
              font-serif
              text-[36px]
              sm:text-[41px]
              leading-tight
              tracking-[-0.04em]
              font-semibold
              text-[#241812]
            "
                    >
                        Create Account
                    </h1>

                    <p
                        className="
              mt-3
              max-w-[400px]
              mx-auto
              text-[17px]
              sm:text-[18px]
              leading-[1.4]
              text-[#716b67]
            "
                    >
                        Create your account and start your
                        <br />
                        flavorful journey with Savoré.
                    </p>

                </div>


                {/* ================= FORM ================= */}
                <form
                    onSubmit={handleSubmit}
                    className="mt-7"
                >

                    {/* FULL NAME */}
                    <div>

                        <label
                            htmlFor="name"
                            className="
                block
                text-[17px]
                sm:text-[18px]
                font-medium
                text-[#241b16]
                mb-2
              "
                        >
                            Full Name
                        </label>

                        <div className="relative">

                            <div
                                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-[#4d3324]
                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-[24px] h-[24px]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <circle cx="12" cy="8" r="3.2" />
                                    <path d="M5.5 20c.8-3.5 3-5.2 6.5-5.2s5.7 1.7 6.5 5.2" />
                                </svg>
                            </div>

                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your full name"
                                className="
                  w-full
                  h-[62px]
                  rounded-[14px]
                  border border-[#ddd5cc]
                  bg-[#fff]
                  pl-[68px]
                  pr-5
                  text-[16px]
                  text-[#30251f]
                  outline-none
                  placeholder:text-[#88827d]
                  focus:border-[#704326]
                  focus:ring-1
                  focus:ring-[#704326]/20
                "
                            />

                        </div>

                    </div>


                    {/* EMAIL */}
                    <div className="mt-5">

                        <label
                            htmlFor="email"
                            className="
                block
                text-[17px]
                sm:text-[18px]
                font-medium
                text-[#241b16]
                mb-2
              "
                        >
                            Email Address
                        </label>

                        <div className="relative">

                            <div
                                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-[#4d3324]
                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-[24px] h-[24px]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <rect
                                        x="3"
                                        y="5"
                                        width="18"
                                        height="14"
                                        rx="1.5"
                                    />
                                    <path d="m4 7 8 6 8-6" />
                                </svg>
                            </div>

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                className="
                  w-full
                  h-[62px]
                  rounded-[14px]
                  border border-[#ddd5cc]
                  bg-[#fff]
                  pl-[68px]
                  pr-5
                  text-[16px]
                  text-[#30251f]
                  outline-none
                  placeholder:text-[#88827d]
                  focus:border-[#704326]
                  focus:ring-1
                  focus:ring-[#704326]/20
                "
                            />

                        </div>

                    </div>


                    {/* PASSWORD */}
                    <div className="mt-5">

                        <label
                            htmlFor="password"
                            className="
                block
                text-[17px]
                sm:text-[18px]
                font-medium
                text-[#241b16]
                mb-2
              "
                        >
                            Password
                        </label>

                        <div className="relative">

                            <div
                                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-[#4d3324]
                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-[24px] h-[24px]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <rect
                                        x="5"
                                        y="10"
                                        width="14"
                                        height="11"
                                        rx="2"
                                    />
                                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                    <circle cx="12" cy="15.5" r="1" />
                                </svg>
                            </div>

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                className="
                  w-full
                  h-[62px]
                  rounded-[14px]
                  border border-[#ddd5cc]
                  bg-[#fff]
                  pl-[68px]
                  pr-[65px]
                  text-[16px]
                  text-[#30251f]
                  outline-none
                  placeholder:text-[#88827d]
                  focus:border-[#704326]
                  focus:ring-1
                  focus:ring-[#704326]/20
                "
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="
                  absolute
                  right-5
                  top-1/2
                  -translate-y-1/2
                  text-[#4d3324]
                  hover:opacity-60
                "
                            >
                                {showPassword ? "◉" : "◌"}
                            </button>

                        </div>

                    </div>


                    {/* CONFIRM PASSWORD */}
                    <div className="mt-5">

                        <label
                            htmlFor="confirmPassword"
                            className="
                block
                text-[17px]
                sm:text-[18px]
                font-medium
                text-[#241b16]
                mb-2
              "
                        >
                            Confirm Password
                        </label>

                        <div className="relative">

                            <div
                                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-[#4d3324]
                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-[24px] h-[24px]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                >
                                    <rect
                                        x="5"
                                        y="10"
                                        width="14"
                                        height="11"
                                        rx="2"
                                    />
                                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                    <circle cx="12" cy="15.5" r="1" />
                                </svg>
                            </div>

                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm your password"
                                className="
                  w-full
                  h-[62px]
                  rounded-[14px]
                  border border-[#ddd5cc]
                  bg-[#fff]
                  pl-[68px]
                  pr-[65px]
                  text-[16px]
                  text-[#30251f]
                  outline-none
                  placeholder:text-[#88827d]
                  focus:border-[#704326]
                  focus:ring-1
                  focus:ring-[#704326]/20
                "
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="
                  absolute
                  right-5
                  top-1/2
                  -translate-y-1/2
                  text-[#4d3324]
                  hover:opacity-60
                "
                            >
                                {showConfirmPassword ? "◉" : "◌"}
                            </button>

                        </div>

                    </div>


                    {/* TERMS */}
                    <div className="flex items-start gap-3 mt-5">

                        <input
                            id="terms"
                            type="checkbox"
                            className="
                mt-[3px]
                w-[18px]
                h-[18px]
                accent-[#704326]
                cursor-pointer
              "
                        />

                        <label
                            htmlFor="terms"
                            className="text-[13px] leading-[1.4] text-[#625b56]"
                        >
                            I agree to the{" "}
                            <Link
                                href="/terms"
                                className="text-[#704326] underline"
                            >
                                Terms &amp; Conditions
                            </Link>{" "}
                            and{" "}
                            <Link
                                href="/privacy"
                                className="text-[#704326] underline"
                            >
                                Privacy Policy
                            </Link>
                        </label>

                    </div>


                    {/* CREATE ACCOUNT BUTTON */}
                    <button
                        type="submit"
                        className="
              w-full
              h-[64px]
              mt-6
              rounded-[15px]
              bg-[#6b3f24]
              text-white
              flex
              items-center
              justify-center
              gap-4
              text-[18px]
              font-medium
              hover:bg-[#57321e]
              active:scale-[0.99]
              transition-all
              shadow-[0_8px_20px_rgba(107,63,36,0.12)]
            "
                    >
                        <span>Create Account</span>

                        <svg
                            viewBox="0 0 24 24"
                            className="w-[23px] h-[23px]"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <path d="M5 12h13" />
                            <path d="m13 6 6 6-6 6" />
                        </svg>

                    </button>


                    {/* DIVIDER */}
                    <div className="flex items-center gap-4 my-6">

                        <div className="h-px bg-[#d8cec3] flex-1" />

                        <span className="text-[15px] text-[#4f4945] whitespace-nowrap">
                            or continue with
                        </span>

                        <div className="h-px bg-[#d8cec3] flex-1" />

                    </div>


                    {/* SOCIAL BUTTONS */}
                    <div className="grid grid-cols-2 gap-3">

                        <button
                            type="button"
                            className="
                h-[60px]
                rounded-[14px]
                border border-[#ddd8d1]
                bg-white
                flex items-center justify-center gap-3
                text-[16px]
                hover:bg-[#faf8f5]
                transition
              "
                        >
                            <span className="text-[21px] font-bold text-[#4285F4]">
                                G
                            </span>
                            Google
                        </button>


                        <button
                            type="button"
                            className="
                h-[60px]
                rounded-[14px]
                border border-[#ddd8d1]
                bg-white
                flex items-center justify-center gap-3
                text-[16px]
                hover:bg-[#faf8f5]
                transition
              "
                        >
                            <span
                                className="
                  w-[27px]
                  h-[27px]
                  rounded-full
                  bg-[#1877f2]
                  text-white
                  flex items-center justify-center
                  font-bold text-[20px]
                "
                            >
                                f
                            </span>

                            Facebook
                        </button>

                    </div>


                    {/* LOGIN LINK */}
                    <p className="text-center mt-8 text-[16px] text-[#625d59]">

                        Already have an account?{" "}

                        <Link
                            href="/login"
                            className="
                font-semibold
                text-[#704326]
                hover:text-[#4e2c1b]
              "
                        >
                            Log In
                        </Link>

                    </p>

                </form>

            </div>

        </main>
    );
}