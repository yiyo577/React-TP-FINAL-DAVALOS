import React from "react";
import ItemCount from "./Itemcount";

export default function ItemDetail({ producto, onAddToCart }) {
  if (!producto) return null;

  return (
    <div style={{ padding: "1rem", border: "1px solid #ddd", borderRadius: 6 }}>
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Categoría: {producto.categoria}</p>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>

      <ItemCount stock={producto.stock} initial={1} onAdd={(cantidad) => onAddToCart(cantidad)} />
    </div>
  );
}
