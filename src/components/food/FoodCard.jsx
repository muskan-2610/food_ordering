"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { StarIcon, HeartIcon, CartIcon } from "@/components/ui/Icons";
import { useCart } from "@/context/CartContext";
import Badge from "@/components/ui/Badge";

export default function FoodCard({
  food,
  className = "",
}) {
  const { addToCart, toggleFavorite, isFavorite, items, updateQuantity } = useCart();

  const foodDatabaseId = (food?._id || food?.foodId || food?.id || "food-1").toString();

  const {
    name = "Signature Dish",
    slug = "signature-dish",
    category = "Specialty",
    price = 350,
    rating = 4.8,
    reviews = 124,
    image = "/assets/foods/pizza/01_margherita_pizza.jpg",
    description = "Authentic recipe crafted with fresh farm ingredients and signature spices.",
    isVeg = true,
    isBestseller = false,
  } = food || {};

  const cartItem = items.find(
    (item) => (item.foodId || item._id || item.id) === foodDatabaseId
  );
  const inCart = !!cartItem;
  const isFav = isFavorite(foodDatabaseId);

  return (
    <div
      className={`group relative flex flex-col bg-[#FCFAF5] border border-[#61543C]/20 rounded-3xl p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8965B]/60 hover:shadow-savore-lg ${className}`}
    >
      {/* Food Image Container */}
      <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden bg-[#EDE2CE]/40 mb-4">
        <Link href={`/menu/${slug}`}>
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(foodDatabaseId);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-90 shadow-sm backdrop-blur-xs ${
            isFav
              ? "bg-[#FCFAF5] text-[#AE5521]"
              : "bg-[#FCFAF5]/90 text-[#83867C] hover:text-[#AE5521]"
          }`}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          <HeartIcon className="w-4 h-4" filled={isFav} />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {isBestseller && (
            <Badge variant="bestseller" className="text-[10px] py-0.5 px-2.5">
              Bestseller
            </Badge>
          )}
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/90 backdrop-blur-xs shadow-xs ${
              isVeg ? "text-green-700" : "text-red-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isVeg ? "bg-green-600" : "bg-red-600"
              }`}
            />
            {isVeg ? "Pure Veg" : "Non-Veg"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-[#83867C] mb-1.5">
            <span className="font-medium tracking-wide uppercase">{category}</span>
            <div className="flex items-center gap-1 font-semibold text-[#1C160F]">
              <StarIcon className="w-3.5 h-3.5" />
              <span>{rating}</span>
              <span className="text-[#83867C] font-normal">({reviews})</span>
            </div>
          </div>

          {/* Dish Name */}
          <Link href={`/menu/${slug}`}>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C160F] group-hover:text-[#AE5521] transition-colors line-clamp-1 mb-1.5">
              {name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-[#83867C] line-clamp-2 leading-relaxed mb-4">
            {description}
          </p>
        </div>

        {/* Price and Cart Action */}
        <div className="flex items-center justify-between pt-3 border-t border-[#61543C]/15 mt-auto">
          <div>
            <span className="text-[11px] text-[#83867C] uppercase tracking-wider block font-medium">
              Price
            </span>
            <span className="font-serif text-lg sm:text-xl font-bold text-[#172012]">
              ₹{price}
            </span>
          </div>

          {inCart ? (
            <div className="inline-flex items-center rounded-full bg-[#172012] text-white px-2 py-1 gap-2 shadow-xs">
              <button
                type="button"
                onClick={() => updateQuantity(foodDatabaseId, -1)}
                className="w-6 h-6 flex items-center justify-center font-bold hover:text-[#C8965B] transition-colors"
                aria-label="Decrease"
              >
                −
              </button>
              <span className="text-xs font-bold min-w-4 text-center">
                {cartItem.quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(foodDatabaseId, 1)}
                className="w-6 h-6 flex items-center justify-center font-bold hover:text-[#C8965B] transition-colors"
                aria-label="Increase"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                addToCart(
                  { ...food, id: foodDatabaseId, foodId: foodDatabaseId },
                  1
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#172012] text-[#FFFDF6] hover:bg-[#263F1B] active:bg-[#0D130B] border border-[#263F1B] transition-all duration-200 shadow-xs hover:shadow-sm"
            >
              <CartIcon className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
