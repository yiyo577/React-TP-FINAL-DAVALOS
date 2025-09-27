import React from "react";
import { useCart } from "../context/cartcontext";

export default function CartContainer() {
  const { cart } = useCart();

  if (cart.length === 0) return <h2>🛒 Tu carrito está vacío</h2>;

  const total = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>🛒 Tu carrito</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
        <thead>
          <tr>
            <th style={{ borderBottom: "1px solid #ccc" }}>Producto</th>
            <th style={{ borderBottom: "1px solid #ccc" }}>Precio</th>
            <th style={{ borderBottom: "1px solid #ccc" }}>Cantidad</th>
            <th style={{ borderBottom: "1px solid #ccc" }}>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td style={{ padding: "0.5rem" }}>{item.nombre}</td>
              <td style={{ padding: "0.5rem" }}>${item.precio}</td>
              <td style={{ padding: "0.5rem" }}>{item.cantidad}</td>
              <td style={{ padding: "0.5rem" }}>${item.precio * item.cantidad}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 style={{ marginTop: "1rem" }}>Total: ${total}</h3>
    </div>
  );
}
