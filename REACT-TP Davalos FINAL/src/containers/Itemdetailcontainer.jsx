import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productos } from "../data/productos";
import { useCart } from "../context/cartcontext";

export default function ItemDetailContainer() {
  const { itemId } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducto = new Promise((resolve) => {
      setTimeout(() => resolve(productos.find((p) => p.id === parseInt(itemId))), 500);
    });

    fetchProducto
      .then((res) => setProducto(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) return <p>Cargando producto...</p>;
  if (!producto) return <p>Producto no encontrado.</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{producto.nombre}</h2>
      <img
        src={producto.imagen}
        alt={producto.nombre}
        style={{ width: "250px", borderRadius: "10px" }}
      />
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio}</p>
      <p>Stock: {producto.stock}</p>

      <button
        onClick={() => addToCart(producto)}
        style={{
          background: "green",
          color: "white",
          padding: "0.5rem 1rem",
          border: "none",
          borderRadius: "5px",
          marginTop: "1rem",
          cursor: "pointer",
        }}
      >
        Agregar al carrito
      </button>
    </div>
  );
}
