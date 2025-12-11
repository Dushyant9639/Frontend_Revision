import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, onView, onAdd }) {
  if (!products || products.length === 0) {
    return <div className="empty">No products found.</div>;
  }

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onView={onView} onAdd={onAdd} />
      ))}
    </div>
  );
}
