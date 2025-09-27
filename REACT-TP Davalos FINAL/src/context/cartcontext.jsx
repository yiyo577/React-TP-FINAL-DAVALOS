// src/context/CartContext.jsx
import React, { createContext, useState, useContext } from "react";

// Creamos el contexto
const CartContext = createContext();

// Hook para usar el carrito fácilmente
export const useCart = () => useContext(CartContext);

// Proveedor del carrito
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Agregar un producto al carrito
  const addToCart = (producto) => {
    setCart((prev) => {
      const existente = prev.find((item) => item.id === producto.id);
      if (existente) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        return [...prev, { ...producto, cantidad: 1 }];
      }
    });
  };

  // Cantidad total de productos en el carrito
  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}
