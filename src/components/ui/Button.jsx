import React from "react";
import Link from "next/link";
import { ArrowRightIcon, PlayIcon } from "./Icons";

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  showArrow = false,
  showPlay = false,
  className = "",
  disabled = false,
  onClick,
  type = "button",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C8965B]/40 disabled:opacity-45 disabled:cursor-not-allowed select-none cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5 h-8",
    md: "text-sm px-6 py-2.5 gap-2 h-11",
    lg: "text-base px-8 py-3.5 gap-2.5 h-13",
  };

  const variantStyles = {
    // Figma Primary: Terracotta Burnt Orange (#AE5521)
    primary:
      "bg-[#AE5521] text-[#FFFDF6] hover:bg-[#8E4717] active:bg-[#6E3710] shadow-[0_4px_14px_rgba(174,85,33,0.25)] border border-[#AE5521]",
    // Dark Olive Button (#172012)
    dark:
      "bg-[#172012] text-[#FFFDF6] hover:bg-[#263F1B] active:bg-[#0D130B] border border-[#263F1B] shadow-sm",
    // Warm Caramel Gold (#C8965B)
    gold:
      "bg-[#C8965B] text-[#172012] hover:bg-[#B97B31] active:bg-[#96501F] border border-[#C8965B] shadow-sm",
    // Outline Warm
    outline:
      "bg-transparent text-[#1C160F] border border-[#61543C]/40 hover:bg-[#FAF7EF] hover:border-[#AE5521] hover:text-[#AE5521] active:bg-[#EDE2CE]",
    // Ghost
    ghost:
      "bg-transparent text-[#1C160F] hover:bg-[#FAF7EF] active:bg-[#EDE2CE]",
    // Figma Story Pill (#26:102)
    story:
      "bg-[#FFFDF6]/90 text-[#1C160F] border border-[#61543C]/30 hover:border-[#C8965B] hover:text-[#AE5521] shadow-xs backdrop-blur-xs",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${
    variantStyles[variant] || variantStyles.primary
  } ${className}`;

  const content = (
    <>
      {showPlay && (
        <span className="w-6 h-6 rounded-full bg-[#AE5521] text-white flex items-center justify-center mr-1">
          <PlayIcon className="w-3 h-3 ml-0.5 fill-current" />
        </span>
      )}
      <span>{children}</span>
      {showArrow && (
        <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`group ${combinedClasses}`} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`group ${combinedClasses}`}
      {...props}
    >
      {content}
    </button>
  );
}
