import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function CategoryCard({
  category,
  isActive = false,
  className = "",
}) {
  const {
    id = "pizza",
    name = "Artisanal Pizzas",
    slug = "pizza",
    itemCount = 12,
    image = "/assets/dish_pizza.png",
    description = "Stone-baked authentic Italian crusts",
  } = category || {};

  return (
    <Link
      href={`/menu?category=${slug}`}
      className={`group relative flex flex-col items-center text-center p-5 sm:p-6 rounded-3xl bg-[#FCFAF5] border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-savore-lg ${
        isActive
          ? "border-[#C8965B] ring-2 ring-[#C8965B]/20 bg-[#FAF7EF]"
          : "border-[#61543C]/20 hover:border-[#C8965B]/60"
      } ${className}`}
    >
      {/* Category Imagery Inset */}
      <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 bg-[#EDE2CE]/50 p-2 border border-[#61543C]/15 group-hover:border-[#C8965B]/50 transition-colors">
        <div className="relative w-full h-full rounded-full overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 112px, 128px"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C160F] group-hover:text-[#AE5521] transition-colors mb-1">
        {name}
      </h3>

      {/* Dish Count */}
      <span className="text-xs font-semibold text-[#83867C] tracking-wide uppercase mb-3">
        {itemCount} Dishes
      </span>

      {/* Explore link / arrow */}
      <div className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#C8965B] group-hover:text-[#AE5521] transition-colors">
        <span>Explore Menu</span>
        <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
