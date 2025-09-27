import React from "react";
import Item from "./Item";

export default function ItemList({ items }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
      {items.map((producto) => (
        <Item key={producto.id} producto={producto} />
      ))}
    </div>
  );
}
