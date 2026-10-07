import React from "react";
import Link from "next/link";

export default function IconButton({
  children,
  href,
  badgeCount,
  onClick,
  className = "",
  size = "md",
  ariaLabel,
  disabled = false,
  ...props
}) {
  const sizeStyles = {
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-12 h-12",
  };

  const combinedClasses = `relative inline-flex items-center justify-center rounded-full bg-[#FAF7EF] border border-[#61543C]/25 text-[#1C160F] hover:border-[#C8965B] hover:bg-[#F6F0E1] active:bg-[#EDE2CE] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C8965B]/30 disabled:opacity-40 disabled:cursor-not-allowed ${
    sizeStyles[size] || sizeStyles.md
  } ${className}`;

  const content = (
    <>
      {children}
      {badgeCount !== undefined && badgeCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full bg-[#AE5521] text-white text-[11px] font-bold shadow-xs">
          {badgeCount > 99 ? "99+" : badgeCount}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={combinedClasses} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combinedClasses}
      {...props}
    >
      {content}
    </button>
  );
}
