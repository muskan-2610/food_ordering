import React from "react";
import { SearchIcon } from "./Icons";

export default function Input({
  label,
  error,
  icon,
  className = "",
  rounded = "default",
  ...props
}) {
  const roundedStyles = {
    full: "rounded-full",
    default: "rounded-xl",
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold text-[#1C160F]/80 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3.5 text-[#83867C] pointer-events-none flex items-center">
            {icon}
          </span>
        )}
        <input
          className={`w-full bg-[#FCFAF5] border border-[#61543C]/25 text-[#1C160F] placeholder-[#83867C] px-4 py-2.5 text-sm transition-all duration-200 focus:outline-none focus:border-[#C8965B] focus:ring-2 focus:ring-[#C8965B]/20 disabled:bg-[#EDE2CE]/40 disabled:cursor-not-allowed ${
            icon ? "pl-10" : ""
          } ${roundedStyles[rounded] || roundedStyles.default} ${
            error ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function SearchInput({
  placeholder = "Search our menu...",
  value,
  onChange,
  className = "",
  ...props
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <SearchIcon className="absolute left-3.5 w-4 h-4 text-[#83867C] pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-[#FAF7EF] border border-[#61543C]/25 text-[#1C160F] placeholder-[#83867C] text-sm pl-9 pr-4 py-2 rounded-full transition-all duration-200 focus:outline-none focus:border-[#C8965B] focus:ring-2 focus:ring-[#C8965B]/20 focus:bg-[#FFFFFF]"
        {...props}
      />
    </div>
  );
}
