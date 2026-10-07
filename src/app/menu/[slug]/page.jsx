import React, { Suspense } from "react";
import FoodDetailsClient from "./FoodDetailsClient";

export default async function FoodDetailsPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F3EA] flex items-center justify-center"><p className="text-[#876139] font-medium">Loading dish details...</p></div>}>
      <FoodDetailsClient slug={slug} />
    </Suspense>
  );
}