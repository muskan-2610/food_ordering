import React from "react";

export default function Tabs({
  tabs,
  activeTab,
  onChange,
  className = "",
  variant = "pills",
}) {
  if (variant === "underline") {
    return (
      <div className={`flex border-b border-[#61543C]/20 gap-8 ${className}`}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`pb-3 text-sm font-semibold transition-all relative ${
                isActive
                  ? "text-[#1C160F] font-bold"
                  : "text-[#83867C] hover:text-[#1C160F]"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8965B]" />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-[#172012] text-[#FFFDF6] border border-[#172012] shadow-xs"
                : "bg-[#FAF7EF] text-[#61543C] border border-[#61543C]/20 hover:border-[#C8965B] hover:text-[#1C160F]"
            }`}
          >
            {tab.icon && <span className="mr-1.5 inline-block">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  isActive
                    ? "bg-[#C8965B] text-white"
                    : "bg-[#EDE2CE] text-[#1C160F]"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
