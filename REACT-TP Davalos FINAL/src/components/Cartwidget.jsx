import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

export default function CartWidget() {
  const { totalItems } = useCart();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <span style={{ fontSize: "1.2rem" }}>🛒</span>
      <span>{totalItems}</span>

      <Link
        to="/cart"
        style={{
          background: "blue",
          color: "white",
          padding: "0.3rem 0.8rem",
          borderRadius: "5px",
          textDecoration: "none",
          fontSize: "0.9rem",
        }}
      >
        Ver carrito
      </Link>
    </div>
  );
}
