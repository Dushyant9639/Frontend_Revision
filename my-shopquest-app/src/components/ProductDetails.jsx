import React from "react";

export default function ProductDetails({ product, onAdd }) {
  if (!product) return <div className="panel">Select a product to see details.</div>;

  return (
    <div className="panel details-panel">
      <div className="details-top">
        <img src={product.image} alt={product.title} />
        <div className="details-info">
          <h3>{product.title}</h3>
          <div className="muted">{product.category}</div>
          <div className="large-price">${product.price.toFixed(2)}</div>
          <p>{product.description}</p>
          <div style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
