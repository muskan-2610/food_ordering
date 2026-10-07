import React from "react";

export function Container({ children, className = "", size = "default", ...props }) {
  const sizeStyles = {
    default: "max-w-[1440px]",
    narrow: "max-w-4xl",
    wide: "max-w-[1600px]",
    checkout: "max-w-3xl",
  };

  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 ${
        sizeStyles[size] || sizeStyles.default
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  texture = false,
  dark = false,
  ...props
}) {
  return (
    <section
      id={id}
      className={`relative py-12 md:py-20 lg:py-24 ${
        texture ? "paper-texture" : ""
      } ${dark ? "bg-[#1C160F] text-[#FFFDF6]" : ""} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
