import React, { useState } from "react";

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);
  const [msg, setMsg] = useState("");

  const aumentar = () => {
    if (count < stock) setCount(count + 1);
  };

  const disminuir = () => {
    if (count > 1) setCount(count - 1);
  };

  const handleAdd = () => {
    if (onAdd) onAdd(count);
    setMsg(`Agregaste ${count} unidad${count > 1 ? "es" : ""}`);
    setTimeout(() => setMsg(""), 2000); // desaparece luego
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <button onClick={disminuir}>-</button>
        <span>{count}</span>
        <button onClick={aumentar}>+</button>
      </div>
      <div style={{ marginTop: "0.5rem" }}>
        <button onClick={handleAdd} disabled={stock === 0}>
          Agregar al carrito
        </button>
      </div>
      {msg && <p style={{ marginTop: "0.5rem" }}>{msg}</p>}
    </div>
  );
}
