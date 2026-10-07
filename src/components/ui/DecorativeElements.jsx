import React from "react";
import Image from "next/image";

/**
 * Reusable Decorative Assets & Background Elements from Figma
 * (#99:1400 tomato scene, #104:1400 chilli scene, #101:1400 leaf decoration, #132:2516 spice flecks)
 */

export function SpiceFlecks({ className = "" }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <span className="absolute top-[15%] left-[8%] w-1.5 h-1.5 rounded-full bg-[#C8965B]/60 animate-pulse" />
      <span className="absolute top-[35%] right-[10%] w-2 h-2 rounded-full bg-[#C8965B]/40" />
      <span className="absolute bottom-[20%] left-[18%] w-1 h-1 rounded-full bg-[#AE5521]/50" />
      <span className="absolute bottom-[30%] right-[22%] w-1.5 h-1.5 rounded-full bg-[#C8965B]/50" />
      <span className="absolute top-[60%] left-[5%] w-2.5 h-2.5 rounded-full bg-[#C8965B]/30" />
    </div>
  );
}

export function DecorativeLeaf({
  position = "left",
  size = "md",
  className = "",
}) {
  const sizeMap = {
    sm: "w-16 h-16 sm:w-20 sm:h-20",
    md: "w-24 h-24 sm:w-32 sm:h-32",
    lg: "w-36 h-36 sm:w-48 sm:h-48",
  };

  const posClass =
    position === "left"
      ? "-left-6 top-1/4 -rotate-12"
      : "-right-6 bottom-1/4 rotate-45";

  return (
    <div
      className={`absolute pointer-events-none select-none opacity-80 z-0 ${sizeMap[size]} ${posClass} ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/assets/leaf_decoration.png"
        alt=""
        fill
        sizes="128px"
        className="object-contain"
      />
    </div>
  );
}

export function DecorativeTomatoScene({ className = "" }) {
  return (
    <div
      className={`relative pointer-events-none select-none w-48 h-48 sm:w-64 sm:h-64 ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/assets/tomato_scene.png"
        alt=""
        fill
        sizes="256px"
        className="object-contain"
      />
    </div>
  );
}

export function DecorativeChilliScene({ className = "" }) {
  return (
    <div
      className={`relative pointer-events-none select-none w-48 h-48 sm:w-64 sm:h-64 ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/assets/chilli_scene.png"
        alt=""
        fill
        sizes="256px"
        className="object-contain"
      />
    </div>
  );
}

export function PaperTextureBackground({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute inset-0 pointer-events-none opacity-40 bg-repeat z-0"
        style={{
          backgroundImage: "url('/assets/clean_paper_texture_e30459.png')",
          backgroundSize: "600px auto",
        }}
        aria-hidden="true"
      />
      <div className="relative z-1">{children}</div>
    </div>
  );
}
