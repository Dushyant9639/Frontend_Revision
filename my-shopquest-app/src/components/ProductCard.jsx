import React from "react";

export default function ProductCard({ product, onView, onAdd }) {
  return (
    <div className="card">
      <div className="card-media">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="card-body">
        <h4 className="card-title">{product.title}</h4>
        <div className="card-meta">
          <span className="price">${product.price.toFixed(2)}</span>
          <span className="category">{product.category}</span>
        </div>

        <div className="card-actions">
          <button className="btn outline" onClick={() => onView(product.id)}>View</button>
          <button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
