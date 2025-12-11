import React from "react";

export default function Cart({ cart, onRemove, onCheckout, token }) {
  const total = cart.reduce((s, i) => s + (i.price || i.product.price) * i.qty, 0);

  return (
    <div className="panel cart-panel">
      <h3>Cart</h3>
      {cart.length === 0 ? (
        <div className="muted">Your cart is empty.</div>
      ) : (
        <div>
          {cart.map((c) => (
            <div className="cart-row" key={c.id}>
              <div className="cart-title">{c.title || c.product.title}</div>
              <div className="cart-meta">x{c.qty}</div>
              <div className="cart-actions">
                <button className="small-btn" onClick={() => onRemove(c.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <strong>Total:</strong> ${total.toFixed(2)}
          </div>
          <div style={{ marginTop: 10 }}>
            <button className="btn" onClick={onCheckout}>
              {token ? "Checkout" : "Login to checkout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
