"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { FOOD_ITEMS } from "@/data/mockData";
import {
  StarIcon,
  CartIcon,
  ChevronLeftIcon,
  ArrowRightIcon,
  LeafIcon,
} from "@/components/ui/Icons";

/* ── Local icon helpers ─────────────────────────────────────── */
function TimerIcon({ className }) {
  return (
    <svg className={className || "w-5 h-5"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
function ChefHatIcon({ className }) {
  return (
    <svg className={className || "w-5 h-5"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
      <line x1="6" x2="18" y1="17" y2="17"/>
    </svg>
  );
}
function CheckIcon({ className }) {
  return (
    <svg className={className || "w-5 h-5"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  );
}
function MaximizeIcon({ className }) {
  return (
    <svg className={className || "w-4 h-4"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 3 21 3 21 9"/>
      <polyline points="9 21 3 21 3 15"/>
      <line x1="21" x2="14" y1="3" y2="10"/>
      <line x1="3" x2="10" y1="21" y2="14"/>
    </svg>
  );
}
function HeartFilledIcon({ className, filled }) {
  return (
    <svg className={className || "w-5 h-5"} viewBox="0 0 24 24"
      fill={filled ? "#AE5521" : "none"}
      stroke={filled ? "#AE5521" : "currentColor"}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  );
}
function PlusCircleIcon({ className }) {
  return (
    <svg className={className || "w-4 h-4"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" x2="12" y1="5" y2="19"/>
      <line x1="5" x2="19" y1="12" y2="12"/>
    </svg>
  );
}

/* ── Gallery mapping ────────────────────────────────────────── */
const GALLERY = {
  "dish-1": ["/assets/dish_pizza.png","/assets/category_banner.png","/assets/gallery_1.png","/assets/gallery_2.png"],
  "dish-2": ["/assets/category_chinese.png","/assets/gallery_3.png","/assets/gallery_4.png","/assets/gallery_5.png"],
  "dish-3": ["/assets/category_banner.png","/assets/gallery_2.png","/assets/gallery_6.png","/assets/gallery_1.png"],
  "dish-4": ["/assets/hero_food.png","/assets/gallery_1.png","/assets/gallery_3.png","/assets/gallery_4.png"],
  "dish-5": ["/assets/category_desserts.png","/assets/gallery_5.png","/assets/gallery_6.png","/assets/gallery_2.png"],
  "dish-6": ["/assets/category_snacks.png","/assets/gallery_4.png","/assets/gallery_1.png","/assets/gallery_5.png"],
  "dish-7": ["/assets/category_snacks.png","/assets/gallery_3.png","/assets/gallery_2.png","/assets/gallery_6.png"],
  "dish-8": ["/assets/dish_details.png","/assets/gallery_1.png","/assets/gallery_4.png","/assets/gallery_5.png"],
  "dish-9": ["/assets/dessert.png","/assets/gallery_2.png","/assets/gallery_6.png","/assets/gallery_3.png"],
};
const DEFAULT_GALLERY = ["/assets/dish_pizza.png","/assets/gallery_1.png","/assets/gallery_2.png","/assets/gallery_3.png"];

/* ── Mock reviews ───────────────────────────────────────────── */
const REVIEWS = [
  { id:1, author:"Arjun M.", rating:5, date:"2 days ago",  text:"Absolutely delicious! The flavors were perfectly balanced and the presentation was stunning." },
  { id:2, author:"Priya S.", rating:5, date:"1 week ago",  text:"Best dish I have had in a long time. Fresh ingredients, perfectly cooked." },
  { id:3, author:"Rahul K.", rating:4, date:"2 weeks ago", text:"Really good. The portion size was generous and the taste was authentic." },
];

/* ── Related mini-card ──────────────────────────────────────── */
function RelatedCard({ food }) {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const fav = isFavorite(food.id);
  return (
    <div className="relative flex flex-col bg-[#FCF9F3] border border-[#EAE3D7] rounded-[10px] overflow-hidden flex-shrink-0 group hover:-translate-y-0.5 transition-all duration-200 hover:shadow-md hover:border-[#C8965B]/40"
      style={{ width:"174px" }}>
      {/* image */}
      <div className="relative overflow-hidden bg-[#EDE2CE]/40" style={{ height:"61px" }}>
        <Image src={food.image} alt={food.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="174px"/>
        {/* fav */}
        <button type="button" onClick={() => toggleFavorite(food.id)}
          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm z-10"
          aria-label="Favourite">
          <HeartFilledIcon className="w-3 h-3" filled={fav}/>
        </button>
        {/* add */}
        <button type="button" onClick={() => addToCart(food, 1)}
          className="absolute bottom-2 right-2 w-[34px] h-[34px] rounded-full bg-[#64704B] flex items-center justify-center text-white hover:bg-[#4a5536] transition-colors shadow-sm z-10"
          aria-label="Add to cart">
          <PlusCircleIcon className="w-3.5 h-3.5"/>
        </button>
      </div>
      {/* info */}
      <Link href={"/menu/" + food.slug} className="flex-1 p-2.5 block">
        <p className="text-[10px] text-[#7B7B71] font-medium uppercase tracking-wide mb-0.5">{food.category}</p>
        <h4 className="text-[12px] font-bold text-[#171912] leading-tight line-clamp-2 mb-1.5">{food.name}</h4>
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-[#161914]">Rs.{food.price}</span>
          <div className="flex items-center gap-0.5">
            <StarIcon className="w-3 h-3"/>
            <span className="text-[10px] font-semibold text-[#161914]">{food.rating}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}

/* ── Main page ──────────────────────────────────────────────── */

export default function FoodDetailsClient({ slug }) {
  const params   = useParams();
  const router   = useRouter();
  const { addToCart, toggleFavorite, isFavorite } = useCart();

  const currentSlug = slug || params?.slug; const food = FOOD_ITEMS.find((f) => f.slug === currentSlug);

  const [dbFood, setDbFood] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/foods")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.foods)) {
          const match = data.foods.find(
            (f) => f.slug === currentSlug || (food && f.name?.toLowerCase() === food.name?.toLowerCase())
          );
          if (match) {
            const dbId = (match._id || match.id).toString();
            setDbFood({
              ...match,
              id: dbId,
              foodId: dbId,
              _id: dbId,
            });
          }
        }
      })
      .catch((err) => console.error("Failed to fetch food details:", err));
    return () => {
      isMounted = false;
    };
  }, [currentSlug, food]);

  const activeFood = dbFood ? { ...food, ...dbFood, id: dbFood.id, foodId: dbFood.foodId } : food;

  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty]           = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [added, setAdded]         = useState(false);

  // Resets image-gallery index, quantity picker, and add-to-cart
  // confirmation state when navigating between food detail pages (slug change).
  const [prevSlug, setPrevSlug] = useState(slug);
  if (prevSlug !== slug) {
    setPrevSlug(slug);
    setSelectedImg(0);
    setQty(1);
    setAdded(false);
  }

  /* ── 404 ── */
  if (!food) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#F8F3EA]">
        <h1 className="font-serif text-3xl font-bold text-[#1C160F]">Dish Not Found</h1>
        <p className="text-[#7B7B71] text-sm">That dish does not exist on our menu.</p>
        <Link href="/menu" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172012] text-white text-sm font-semibold hover:bg-[#263F1B] transition-colors">
          <ChevronLeftIcon className="w-4 h-4"/> Back to Menu
        </Link>
      </div>
    );
  }

  const gallery  = GALLERY[food.id] || DEFAULT_GALLERY;
  const isFav    = isFavorite(activeFood.id);

  const related  = FOOD_ITEMS.filter((f) => f.categorySlug === food.categorySlug && f.slug !== food.slug);
  const fillers  = FOOD_ITEMS.filter((f) => f.slug !== food.slug && !related.find((r) => r.id === f.id));
  const relatedProducts = [...related, ...fillers].slice(0, 4);

  const handleAddToCart = () => {
    addToCart(activeFood, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const features = [
    { icon: <TimerIcon className="w-[18px] h-[18px] text-[#876139]"/>, label:"Prep Time", value: food.prepTime || "20-25 min" },
    { icon: <LeafIcon  className="w-[18px] h-[18px] text-[#876139]"/>, label:"Type",      value: food.isVeg ? "Pure Veg" : "Non-Veg" },
    { icon: <ChefHatIcon className="w-[18px] h-[18px] text-[#876139]"/>, label:"Calories", value: food.calories || "520 kcal" },
    { icon: <CheckIcon className="w-[18px] h-[18px] text-[#876139]"/>, label:"Spice",     value: food.spiceLevel || "Medium" },
  ];

  const tabs = [
    { id:"description", label:"Description" },
    { id:"ingredients", label:"Ingredients" },
    { id:"reviews",     label:"Reviews (" + food.reviews + ")" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F3EA] relative overflow-x-hidden">

      {/* Paper texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.18] z-0"
        style={{ backgroundImage:"url('/assets/photo_free_paper_texture_425378.png')", backgroundSize:"cover" }}/>

      {/* ======================================================= */}
      {/* SECTION 1 — PRODUCT DETAILS  (Figma: 800×526)           */}
      {/* ======================================================= */}
      <section className="relative z-10">
        <div className="max-w-[800px] mx-auto px-5 sm:px-8 pt-6 pb-8 relative">

          {/* Basil decorations */}
          <div className="hidden lg:block absolute top-0 right-0 pointer-events-none opacity-70 z-20 overflow-hidden"
            style={{ width:"67px", height:"93px" }}>
            <Image src="/assets/decorative_basil.png" alt="" fill className="object-contain object-top"/>
          </div>
          <div className="hidden lg:block absolute bottom-10 left-0 pointer-events-none opacity-55 z-20"
            style={{ width:"57px", height:"91px" }}>
            <Image src="/assets/leaf_decoration.png" alt="" fill className="object-contain"/>
          </div>
          <div className="hidden lg:block absolute bottom-0 right-0 pointer-events-none opacity-45 z-20"
            style={{ width:"67px", height:"107px" }}>
            <Image src="/assets/decorative_basil.png" alt="" fill className="object-contain object-bottom"/>
          </div>

          {/* Back to Menu */}
          <button type="button" onClick={() => router.push("/menu")}
            className="inline-flex items-center gap-1.5 mb-5 text-[#876139] font-bold hover:text-[#AE5521] transition-colors group"
            style={{ fontSize:"11px", fontFamily:"Arimo,Inter,sans-serif" }}>
            <ChevronLeftIcon className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"/>
            Back to Menu
          </button>

          {/* === Two-column grid === */}
          <div className="flex flex-col lg:flex-row gap-8">

            {/* ── LEFT: Product gallery (Figma 429×462) ── */}
            <div className="relative flex-shrink-0 w-full lg:w-[429px]">
              {/* Main image */}
              <div className="relative w-full rounded-[9px] overflow-hidden shadow-lg bg-[#EDE2CE]/50"
                style={{ aspectRatio:"429/462" }}>
                <Image src={gallery[selectedImg]} alt={food.name} fill priority
                  className="object-cover transition-all duration-500"
                  sizes="(max-width:1024px) 100vw, 429px"/>
                {/* Bottom vignette */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background:"linear-gradient(to top,rgba(0,0,0,0.2) 0%,transparent 50%)" }}/>
                {/* Expand button — Figma: right:13 top:13, 30×30, rgba(59,37,27,.72) */}
                <button type="button" aria-label="Expand image"
                  className="absolute z-10 flex items-center justify-center rounded-full text-white transition-colors hover:bg-[rgba(59,37,27,0.9)]"
                  style={{ top:"13px", right:"13px", width:"30px", height:"30px", background:"rgba(59,37,27,0.72)" }}>
                  <MaximizeIcon className="w-3.5 h-3.5"/>
                </button>
              </div>

              {/* Thumbnails — Figma: left:9 top:55, column, gap:4 */}
              <div className="absolute flex flex-col gap-1 z-10"
                style={{ left:"9px", top:"55px" }}>
                {gallery.map((img, idx) => (
                  <button key={idx} type="button" onClick={() => setSelectedImg(idx)}
                    aria-label={"View image " + (idx+1)}
                    className={"relative overflow-hidden transition-all duration-200 border-2 " + (
                      selectedImg === idx
                        ? "border-white shadow-md scale-[1.04] ring-2 ring-[#A17B40] ring-offset-1"
                        : "border-[#C7AF7C] opacity-75 hover:opacity-100"
                    )}
                    style={{ width:"82px", height:"85px", borderRadius:"13px", background:"#A17B40", padding:"3px" }}>
                    <div className="relative w-full h-full overflow-hidden" style={{ borderRadius:"10px" }}>
                      <Image src={img} alt="" fill className="object-cover" sizes="82px"/>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Info panel ── */}
            <div className="flex-1 flex flex-col relative">

              {/* Price — Figma: x:690 y:151, top-right */}
              <div className="self-end flex flex-col items-end mb-2">
                <span className="font-bold text-[#161914]"
                  style={{ fontSize:"22px", fontFamily:"Arimo,Inter,sans-serif" }}>
                  Rs.{food.price}
                </span>
                <span className="text-[#7B7B71]"
                  style={{ fontSize:"9px", fontFamily:"Arimo,Inter,sans-serif" }}>
                  Inclusive of all taxes
                </span>
              </div>

              {/* Bestseller badge — Figma: FFE0AA pill, crown icon */}
              {food.isBestseller && (
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 rounded-full bg-[#FFE0AA] text-[#A26A23] font-bold"
                    style={{ height:"28px", fontSize:"11px", fontFamily:"Arimo,Inter,sans-serif" }}>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="#A26A23" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 4l3 12h14l3-12-6 5-4-8-4 8-6-5z"/>
                    </svg>
                    Bestseller
                  </span>
                </div>
              )}

              {/* Food name — Figma: Playfair 40px bold, #10130E, lineHeight 43 */}
              <h1 className="font-serif font-bold text-[#10130E] mb-4"
                style={{ fontSize:"40px", lineHeight:"43px" }}>
                {food.name}
              </h1>

              {/* Rating — Figma: y:197 */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-[3px]">
                  {[1,2,3,4,5].map((s) => <StarIcon key={s} className="w-3.5 h-3.5"/>)}
                </div>
                <span className="font-bold text-[#161914]"
                  style={{ fontSize:"12px", fontFamily:"Arimo,Inter,sans-serif" }}>{food.rating}</span>
                <span className="text-[#7B7B71]"
                  style={{ fontSize:"11px", fontFamily:"Arimo,Inter,sans-serif" }}>
                  ({food.reviews} reviews)
                </span>
              </div>

              {/* Short desc — Figma: y:236, 290×60, Arimo 13 */}
              <p className="text-[#7B7B71] mb-7 max-w-[290px]"
                style={{ fontSize:"13px", lineHeight:"20px", fontFamily:"Arimo,Inter,sans-serif" }}>
                {food.description}
              </p>

              {/* Purchase controls — Figma: y:310, row, gap:10 */}
              <div className="flex items-center gap-2.5 flex-wrap mb-6">
                {/* Qty selector — Figma: white, border EAE3D7, 118×52, rounded-[11px] */}
                <div className="inline-flex items-center justify-between bg-white border border-[#EAE3D7] select-none"
                  style={{ width:"118px", height:"52px", borderRadius:"11px", padding:"0 16px" }}>
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q-1))} disabled={qty<=1}
                    className="font-bold text-[#171912] flex items-center justify-center hover:text-[#AE5521] disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    style={{ fontSize:"20px", width:"24px" }} aria-label="Decrease quantity">
                    −
                  </button>
                  <span className="font-bold text-[#171912] text-center"
                    style={{ fontSize:"16px", fontFamily:"Arimo,Inter,sans-serif", minWidth:"20px" }}>{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q+1)}
                    className="font-bold text-[#171912] flex items-center justify-center hover:text-[#AE5521] transition-colors"
                    style={{ fontSize:"20px", width:"24px" }} aria-label="Increase quantity">
                    +
                  </button>
                </div>

                {/* Add to Cart — Figma: #3D4B2C (dark olive), 164×52, rounded-[11px] */}
                <button type="button" onClick={handleAddToCart}
                  className={"inline-flex items-center gap-2 font-semibold text-white transition-all duration-200 shadow-sm select-none " + (added ? "bg-[#4a6b34] scale-[0.98]" : "bg-[#3D4B2C] hover:bg-[#2e3920] active:scale-[0.97]")}
                  style={{ width:"164px", height:"52px", borderRadius:"11px", paddingLeft:"30px", paddingRight:"20px", fontSize:"14px" }}>
                  <CartIcon className="w-[18px] h-[18px] flex-shrink-0"/>
                  <span>{added ? "Added!" : "Add to Cart"}</span>
                </button>
              </div>

              {/* Favourite toggle */}
              <button type="button" onClick={() => toggleFavorite(food.id)}
                className={"self-start inline-flex items-center gap-2 font-semibold mb-7 transition-colors " + (isFav ? "text-[#AE5521]" : "text-[#7B7B71] hover:text-[#AE5521]")}
                style={{ fontSize:"11px", fontFamily:"Arimo,Inter,sans-serif" }}>
                <HeartFilledIcon className="w-4 h-4" filled={isFav}/>
                {isFav ? "Saved to Favourites" : "Save to Favourites"}
              </button>

              {/* Feature strip — Figma: #F5ECDD, 300×94, rounded-12, row, 4 cols */}
              <div className="bg-[#F5ECDD] max-w-[300px]" style={{ borderRadius:"12px", paddingTop:"18px" }}>
                <div className="grid grid-cols-4 divide-x divide-[#e0d6c4]">
                  {features.map((fc, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 px-1 pb-4 text-center">
                      <div className="flex items-center justify-center" style={{ width:"22px", height:"22px" }}>
                        {fc.icon}
                      </div>
                      <span className="font-bold text-[#161914] leading-tight break-all"
                        style={{ fontSize:"8.5px", fontFamily:"Arimo,Inter,sans-serif" }}>{fc.value}</span>
                      <span className="text-[#7B7B71] leading-tight"
                        style={{ fontSize:"7.5px", fontFamily:"Arimo,Inter,sans-serif" }}>{fc.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>{/* end 2-col grid */}

          {/* Section divider — Figma: y:525 */}
          <div className="h-px bg-[#EAE3D7] mt-8"/>
        </div>
      </section>

      {/* ======================================================= */}
      {/* SECTION 2 — DESCRIPTION  (Figma: 800×216)               */}
      {/* ======================================================= */}
      <section className="relative z-10">
        <div className="max-w-[800px] mx-auto px-5 sm:px-8">

          {/* Tabs — Figma: x:27 y:10, row gap:28 */}
          <div className="flex" style={{ gap:"28px" }}>
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)}
                  className={"relative font-bold transition-colors " + (active ? "text-[#161914]" : "text-[#7B7B71] hover:text-[#161914]")}
                  style={{ fontSize:"14px", fontFamily:"Arimo,Inter,sans-serif", paddingTop:"16px", paddingBottom:"16px" }}>
                  {tab.label}
                  {active && <div className="absolute bottom-0 left-0 right-0 bg-[#876139] rounded-full" style={{ height:"2px" }}/>}
                </button>
              );
            })}
          </div>

          {/* Tab divider */}
          <div className="h-px bg-[#EAE3D7] mb-6"/>

          {/* Content row */}
          <div className="flex gap-8 pb-8">

            {/* Tab body */}
            <div className="flex-1">
              {activeTab === "description" && (
                <p className="text-[#7B7B71]"
                  style={{ fontSize:"13px", lineHeight:"21px", fontFamily:"Arimo,Inter,sans-serif" }}>
                  {food.description} A timeless classic made with handpicked ingredients, expertly prepared by our chefs using age-old techniques and the freshest produce sourced daily.
                </p>
              )}
              {activeTab === "ingredients" && (
                <ul className="space-y-2.5">
                  {(food.ingredients || ["Fresh organic ingredients","Chef secret spice blend","Premium quality produce"]).map((ing, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[#7B7B71]"
                      style={{ fontSize:"13px", fontFamily:"Arimo,Inter,sans-serif" }}>
                      <span className="rounded-full bg-[#876139] flex-shrink-0"
                        style={{ width:"6px", height:"6px", marginTop:"7px" }}/>
                      {ing}
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === "reviews" && (
                <div className="space-y-4">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className="bg-[#FCF9F3] border border-[#EAE3D7] p-4" style={{ borderRadius:"12px" }}>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-bold text-[#161914]" style={{ fontSize:"13px" }}>{rev.author}</span>
                          <span className="text-[#7B7B71] ml-2" style={{ fontSize:"11px" }}>{rev.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_,i) => <StarIcon key={i} className="w-3 h-3"/>)}
                        </div>
                      </div>
                      <p className="text-[#7B7B71] leading-relaxed" style={{ fontSize:"12px" }}>{rev.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ingredient benefits sidebar — Figma: 205×113, #F5ECDD, rounded-12 */}
            <div className="hidden lg:flex flex-col bg-[#F5ECDD] self-start flex-shrink-0"
              style={{ width:"205px", borderRadius:"12px", padding:"10px 10px 10px 13px", gap:"7px" }}>
              {[
                { label:"100% Fresh Ingredients", icon:<LeafIcon className="w-4 h-4 text-[#876139]"/> },
                { label:"No Artificial Additives",  icon:<HeartFilledIcon className="w-4 h-4" filled={true}/> },
                { label:"Chef Curated Recipe",       icon:<StarIcon className="w-4 h-4"/> },
              ].map((b, i) => (
                <div key={i} className="flex items-center" style={{ gap:"12px" }}>
                  <div className="flex items-center justify-center flex-shrink-0" style={{ width:"19px", height:"19px" }}>
                    {b.icon}
                  </div>
                  <span className="font-bold text-[#161914] leading-tight"
                    style={{ fontSize:"11px", fontFamily:"Arimo,Inter,sans-serif" }}>
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-[#EAE3D7]"/>
        </div>
      </section>

      {/* ======================================================= */}
      {/* SECTION 3 — RELATED PRODUCTS  (Figma: 800×398)          */}
      {/* ======================================================= */}
      <section className="relative z-10 pb-16">
        <div className="max-w-[800px] mx-auto px-5 sm:px-8 pt-7 relative">

          {/* Decorative leaves */}
          <div className="hidden lg:block absolute left-0 top-16 pointer-events-none opacity-40 overflow-hidden"
            style={{ width:"48px", height:"147px" }}>
            <Image src="/assets/floating_basil.png" alt="" fill className="object-contain"/>
          </div>
          <div className="hidden lg:block absolute right-0 bottom-0 pointer-events-none opacity-45"
            style={{ width:"110px", height:"103px" }}>
            <Image src="/assets/decorative_basil.png" alt="" fill className="object-contain"/>
          </div>

          {/* Header — Figma: x:33 y:26, Playfair 22px */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-bold text-[#161914]" style={{ fontSize:"22px" }}>
              You May Also Like
            </h2>
            <Link href="/menu"
              className="inline-flex items-center gap-1.5 text-[#876139] font-bold hover:text-[#AE5521] transition-colors"
              style={{ fontSize:"11px", fontFamily:"Arimo,Inter,sans-serif" }}>
              View More <ArrowRightIcon className="w-3.5 h-3.5"/>
            </Link>
          </div>

          {/* Cards row — Figma: x:33 y:64, row gap:14 */}
          <div className="flex gap-3.5 overflow-x-auto pb-2 -mx-1 px-1"
            style={{ scrollbarWidth:"none", msOverflowStyle:"none" }}>
            {relatedProducts.map((item) => (
              <RelatedCard key={item.id} food={item}/>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}