import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/Itemlist";
import { productos } from "../data/productos";

export default function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoriaId } = useParams();

  useEffect(() => {
    setLoading(true);

    const fetchProductos = new Promise((resolve) => {
      setTimeout(() => resolve(productos), 500);
    });

    fetchProductos
      .then((res) => {
        setItems(categoriaId ? res.filter((p) => p.categoria === categoriaId) : res);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [categoriaId]);

  if (loading) return <p>Cargando productos...</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{categoriaId ? `Categoría: ${categoriaId}` : "Todos los productos"}</h2>
      <ItemList items={items} />
    </div>
  );
}
