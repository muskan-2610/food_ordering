import React from "react";
import { SparkleIcon, StarIcon } from "./Icons";

export default function Badge({
  children,
  variant = "gold",
  icon = null,
  showSparkle = false,
  className = "",
}) {
  // Diet indicators
  if (variant === "veg") {
    return (
      <span
        className={`inline-flex items-center justify-center w-4 h-4 border border-emerald-600 rounded-[3px] bg-white p-[2px] ${className}`}
        title="Vegetarian"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-600" />
      </span>
    );
  }

  if (variant === "nonveg") {
    return (
      <span
        className={`inline-flex items-center justify-center w-4 h-4 border border-rose-600 rounded-[3px] bg-white p-[2px] ${className}`}
        title="Non-Vegetarian"
      >
        <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-rose-600" />
      </span>
    );
  }

  const variantStyles = {
    gold: "border border-[#C8965B]/40 bg-[#FAF7EF]/80 text-[#96501F]",
    olive: "border border-[#263F1B]/30 bg-[#263F1B]/10 text-[#263F1B]",
    terracotta: "border border-[#AE5521]/30 bg-[#AE5521]/10 text-[#AE5521]",
    bestseller: "bg-[#AE5521] text-white border border-[#AE5521]",
    neutral: "border border-[#61543C]/20 bg-[#FAF7EF] text-[#61543C]",
    rating: "bg-[#F5B845]/20 text-[#8E4717] border border-[#F5B845]/50 font-bold",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase select-none ${
        variantStyles[variant] || variantStyles.gold
      } ${className}`}
    >
      {showSparkle && <SparkleIcon className="w-3 h-3 text-[#C8965B]" />}
      {variant === "rating" && <StarIcon className="w-3 h-3 text-[#AE5521] fill-current shrink-0" />}
      {icon}
      <span>{children}</span>
    </span>
  );
}
