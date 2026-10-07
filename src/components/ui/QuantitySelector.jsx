import React from "react";

export default function QuantitySelector({
  quantity = 1,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  size = "md",
  className = "",
}) {
  const sizeStyles = {
    sm: "h-8 px-2 text-xs",
    md: "h-10 px-3 text-sm",
    lg: "h-12 px-4 text-base",
  };

  const btnSizes = {
    sm: "w-6 h-6 text-xs",
    md: "w-7 h-7 text-sm",
    lg: "w-8 h-8 text-base",
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#61543C]/25 bg-[#FAF7EF] text-[#1C160F] select-none ${
        sizeStyles[size] || sizeStyles.md
      } ${className}`}
    >
      <button
        type="button"
        disabled={quantity <= min}
        onClick={onDecrease}
        className={`rounded-full flex items-center justify-center font-bold text-[#61543C] hover:bg-[#C8965B] hover:text-white active:bg-[#9F7038] disabled:opacity-30 disabled:pointer-events-none transition-colors ${
          btnSizes[size] || btnSizes.md
        }`}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <span className="min-w-8 text-center font-bold px-1 text-[#1C160F]">
        {quantity}
      </span>

      <button
        type="button"
        disabled={quantity >= max}
        onClick={onIncrease}
        className={`rounded-full flex items-center justify-center font-bold text-[#61543C] hover:bg-[#C8965B] hover:text-white active:bg-[#9F7038] disabled:opacity-30 disabled:pointer-events-none transition-colors ${
          btnSizes[size] || btnSizes.md
        }`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
