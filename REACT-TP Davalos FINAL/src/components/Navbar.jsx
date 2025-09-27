// src/components/NavBar.jsx
import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        background: "#f5f5f5",
      }}
    >
      {/* Logo / Nombre tienda */}
      <div>
        <Link to="/" style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
          MiTienda
        </Link>
      </div>

      {/* Categorías */}
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/categoria/tecnologia">Tecnología</Link>
        <Link to="/categoria/hogar">Hogar</Link>
        <Link to="/categoria/calzado">Calzado</Link>
        <Link to="/categoria/accesorios">Accesorios</Link>
      </div>

      {/* Carrito */}
      <CartWidget />
    </nav>
  );
}
