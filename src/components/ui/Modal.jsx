"use client";

import React, { useEffect } from "react";
import { CloseIcon } from "./Icons";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-lg",
  className = "",
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0D130B]/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Dialog Surface */}
      <div
        className={`relative w-full ${maxWidth} bg-[#FCFAF5] border border-[#61543C]/30 rounded-3xl p-6 md:p-8 shadow-savore-lg z-10 animate-in fade-in zoom-in-95 duration-200 ${className}`}
      >
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#61543C]/15">
          {title && (
            <h3 className="font-serif text-xl md:text-2xl font-bold text-[#1C160F]">
              {title}
            </h3>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#FAF7EF] text-[#61543C] hover:text-[#1C160F] hover:bg-[#EDE2CE] flex items-center justify-center transition-colors ml-auto"
            aria-label="Close dialog"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto pr-1">
          {children}
        </div>
      </div>
    </div>
  );
}
