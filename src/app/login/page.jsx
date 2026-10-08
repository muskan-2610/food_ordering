"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <main className="min-h-screen bg-[#fffefd] flex items-center justify-center px-4 py-8">

            {/* LOGIN CARD */}
            <div
                className="
          w-full max-w-[550px]
          rounded-[25px]
          border border-[#eadfcf]
          bg-[#fffdf9]
          px-7 py-8
          sm:px-10 sm:py-10
          md:px-[37px] md:py-[34px]
          shadow-[0_8px_35px_rgba(80,65,40,0.04)]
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
              sm:text-[54px]
              md:text-[56px]
              leading-none
              tracking-[-0.05em]
              text-[#292918]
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
              text-[#55554e]
            "
                    >
                        RESTAURANT &amp; KITCHEN
                    </p>

                </div>


                {/* ================= HEADING ================= */}
                <div className="text-center mt-9">

                    <h1
                        className="
              font-serif
              text-[37px]
              sm:text-[41px]
              md:text-[43px]
              leading-tight
              tracking-[-0.04em]
              font-semibold
              text-[#11140f]
            "
                    >
                        Welcome Back
                    </h1>

                    <p
                        className="
              mt-3
              max-w-[390px]
              mx-auto
              text-[18px]
              sm:text-[19px]
              leading-[1.35]
              text-[#62636b]
            "
                    >
                        Log in to continue your flavorful journey
                        <br />
                        with Savoré.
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
                            htmlFor="email"
                            className="
                block
                text-[17px]
                sm:text-[18px]
                font-medium
                text-[#171816]
                mb-2
              "
                        >
                            Email or Phone Number
                        </label>

                        <div className="relative">

                            {/* MAIL ICON */}
                            <div
                                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-[#151914]
                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-[25px] h-[25px]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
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
                                type="text"
                                placeholder="Enter your email or phone"
                                className="
                  w-full
                  h-[68px]
                  rounded-[15px]
                  border
                  border-[#d8d8d8]
                  bg-[#fff]
                  pl-[69px]
                  pr-5
                  text-[17px]
                  text-[#252525]
                  outline-none
                  placeholder:text-[#7b7d86]
                  focus:border-[#314d32]
                  focus:ring-1
                  focus:ring-[#314d32]/20
                "
                            />

                        </div>

                    </div>


                    {/* PASSWORD */}
                    <div className="mt-6">

                        <label
                            htmlFor="password"
                            className="
                block
                text-[17px]
                sm:text-[18px]
                font-medium
                text-[#171816]
                mb-2
              "
                        >
                            Password
                        </label>

                        <div className="relative">

                            {/* LOCK ICON */}
                            <div
                                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-[#151914]
                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-[25px] h-[25px]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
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
                                placeholder="Enter your password"
                                className="
                  w-full
                  h-[68px]
                  rounded-[15px]
                  border
                  border-[#d8d8d8]
                  bg-[#fff]
                  pl-[69px]
                  pr-[65px]
                  text-[17px]
                  outline-none
                  placeholder:text-[#7b7d86]
                  focus:border-[#314d32]
                  focus:ring-1
                  focus:ring-[#314d32]/20
                "
                            />


                            {/* SHOW/HIDE PASSWORD */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="
                  absolute
                  right-5
                  top-1/2
                  -translate-y-1/2
                  text-[#151914]
                  hover:opacity-60
                  transition
                "
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? (
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-[25px] h-[25px]"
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
                                        className="w-[25px] h-[25px]"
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
                    <div className="flex items-center justify-between mt-5">

                        <button
                            type="button"
                            onClick={() => setRemember(!remember)}
                            className="flex items-center gap-3"
                        >

                            <span
                                className={`
                  w-[30px]
                  h-[30px]
                  rounded-[6px]
                  flex
                  items-center
                  justify-center
                  transition
                  ${remember
                                        ? "bg-[#2f5033] text-white"
                                        : "border border-[#cfcfcf] bg-white"
                                    }
                `}
                            >
                                {remember && (
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                    >
                                        <path d="m5 12 4 4L19 6" />
                                    </svg>
                                )}
                            </span>

                            <span className="text-[16px] sm:text-[17px] text-[#20211e]">
                                Remember me
                            </span>

                        </button>


                        <Link
                            href="/forgot-password"
                            className="
                text-[15px]
                sm:text-[16px]
                text-[#79431f]
                underline
                underline-offset-2
                hover:text-[#4d2b18]
              "
                        >
                            Forgot Password?
                        </Link>

                    </div>


                    {/* LOGIN BUTTON */}
                    <button
                        type="submit"
                        className="
              w-full
              h-[69px]
              mt-7
              rounded-[16px]
              bg-[#24472b]
              text-white
              flex
              items-center
              justify-center
              gap-4
              text-[20px]
              font-medium
              hover:bg-[#1d3b23]
              active:scale-[0.99]
              transition-all
              shadow-[0_8px_20px_rgba(36,71,43,0.08)]
            "
                    >
                        <span>Log In</span>

                        <svg
                            viewBox="0 0 24 24"
                            className="w-[25px] h-[25px]"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <path d="M5 12h13" />
                            <path d="m13 6 6 6-6 6" />
                        </svg>

                    </button>


                    {/* DIVIDER */}
                    <div className="flex items-center gap-4 my-7">

                        <div className="h-px bg-[#cfc8bc] flex-1" />

                        <span className="text-[16px] text-[#1f211e] whitespace-nowrap">
                            or continue with
                        </span>

                        <div className="h-px bg-[#cfc8bc] flex-1" />

                    </div>


                    {/* SOCIAL LOGIN */}
                    <div className="grid grid-cols-2 gap-3">

                        {/* GOOGLE */}
                        <button
                            type="button"
                            className="
                h-[68px]
                rounded-[14px]
                border
                border-[#d9d9d9]
                bg-white
                flex
                items-center
                justify-center
                gap-4
                text-[17px]
                hover:bg-[#fafafa]
                transition
              "
                        >

                            <span className="text-[22px] font-bold">
                                <span className="text-[#4285F4]">G</span>
                            </span>

                            <span>Google</span>

                        </button>


                        {/* FACEBOOK */}
                        <button
                            type="button"
                            className="
                h-[68px]
                rounded-[14px]
                border
                border-[#d9d9d9]
                bg-white
                flex
                items-center
                justify-center
                gap-4
                text-[17px]
                hover:bg-[#fafafa]
                transition
              "
                        >

                            <span className="
                w-[29px]
                h-[29px]
                rounded-full
                bg-[#1877f2]
                text-white
                flex
                items-center
                justify-center
                text-[22px]
                font-bold
              ">
                                f
                            </span>

                            <span>Facebook</span>

                        </button>

                    </div>


                    {/* SIGN UP */}
                    <p className="text-center mt-12 text-[17px] text-[#55565a]">

                        Don&apos;t have an account?{" "}

                        <Link
                            href="/signup"
                            className="font-semibold text-[#79431f] hover:text-[#4d2b18]"
                        >
                            Sign Up
                        </Link>

                    </p>

                </form>

            </div>

        </main>
    );
}