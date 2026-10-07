"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export const initialCartItems = [
  {
    id: "dish-1",
    name: "Paneer Tikka Pizza",
    category: "Pizza",
    price: 380,
    quantity: 1,
    image: "/assets/dish_pizza.png",
    spiceLevel: "Medium",
    rating: 4.8,
  },
  {
    id: "dish-2",
    name: "Chilli Garlic Noodles",
    category: "Chinese",
    price: 290,
    quantity: 2,
    image: "/assets/category_chinese.png",
    spiceLevel: "Spicy",
    rating: 4.9,
  },
];

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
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
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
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

  const isFavorite = (id) => favorites.includes(id);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 || items.length === 0 ? 0 : 50;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + deliveryFee + taxes;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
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
