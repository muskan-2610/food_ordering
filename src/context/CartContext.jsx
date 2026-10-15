"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export const initialCartItems = [
  {
    id: "6ac8fad98524462ccdcb05dd",
    foodId: "6ac8fad98524462ccdcb05dd",
    name: "Veg Fried Rice",
    category: "Chinese",
    slug: "veg-fried-rice",
    price: 180,
    quantity: 1,
    image: "/assets/foods/chinese/veg_fried_rice.jpg",
    description: "Classic stir-fried rice tossed with fresh garden vegetables and authentic seasonings.",
    isVeg: true,
    rating: 4.8,
  },
];

export function isDatabaseId(id) {
  return typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Justification: setIsClient(true) is the canonical SSR hydration guard.
    // localStorage is unavailable during server rendering, so a lazy useState
    // initialiser cannot be used here. This effect fires exactly once on mount
    // and never causes cascading renders.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
    const savedCart = localStorage.getItem("savore_cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        setItems(initialCartItems);
      }
    } else {
      setItems(initialCartItems);
    }

    const savedFavs = localStorage.getItem("savore_favorites");
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        setFavorites(["dish-1"]);
      }
    } else {
      setFavorites(["dish-1"]);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("savore_cart", JSON.stringify(items));
    }
  }, [items, isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("savore_favorites", JSON.stringify(favorites));
    }
  }, [favorites, isClient]);

  const addToCart = (product, quantity = 1) => {
    const rawId = (product._id || product.foodId || product.id || "").toString();
    const normalizedItem = {
      ...product,
      id: rawId,
      foodId: rawId,
    };
    setItems((prev) => {
      const existing = prev.find((item) => item.id === rawId);
      if (existing) {
        return prev.map((item) =>
          item.id === rawId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...normalizedItem, quantity }];
    });
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const removeInvalidItems = () => {
    setItems((prev) =>
      prev.filter((item) => isDatabaseId(item.foodId || item._id || item.id))
    );
  };

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  };

  const clearCart = () => {
    setItems([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("savore_cart");
    }
  };

  const isFavorite = (id) => favorites.includes(id);

  const invalidItems = items.filter(
    (item) => !isDatabaseId(item.foodId || item._id || item.id)
  );
  const hasInvalidItems = invalidItems.length > 0;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 || items.length === 0 ? 0 : 50;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + deliveryFee + taxes;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        invalidItems,
        hasInvalidItems,
        removeInvalidItems,
        isDatabaseId,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        favorites,
        toggleFavorite,
        isFavorite,
        subtotal,
        deliveryFee,
        taxes,
        total,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
