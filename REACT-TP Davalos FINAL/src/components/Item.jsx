import React from "react";
import { Link } from "react-router-dom";

export default function Item({ producto }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        borderRadius: "10px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img
        src={producto.imagen}
        alt={producto.nombre}
        style={{ width: "150px", borderRadius: "10px" }}
      />
      <h3>{producto.nombre}</h3>
      <p>${producto.precio}</p>
      <Link to={`/item/${producto.id}`} style={{ textDecoration: "none", color: "blue" }}>
        Ver detalle
      </Link>
    </div>
  );
}
