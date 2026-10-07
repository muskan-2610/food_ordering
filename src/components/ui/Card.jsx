import React from "react";

export default function Card({
  children,
  className = "",
  hover = false,
  padded = true,
  variant = "light",
  ...props
}) {
  const variantStyles = {
    light: "bg-[#FCFAF5] border border-[#61543C]/20 text-[#1C160F]",
    cream: "bg-[#FAF7EF] border border-[#61543C]/20 text-[#1C160F]",
    dark: "bg-[#1C160F] border border-[#61543C]/30 text-[#FFFDF6]",
    sand: "bg-[#EDE2CE] border border-[#C8965B]/30 text-[#1C160F]",
  };

  const hoverStyles = hover
    ? "transition-all duration-300 hover:-translate-y-1 hover:border-[#C8965B]/60 hover:shadow-savore-lg"
    : "shadow-savore";

  return (
    <div
      className={`rounded-2xl md:rounded-3xl ${padded ? "p-6 md:p-8" : ""} ${
        variantStyles[variant] || variantStyles.light
      } ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
