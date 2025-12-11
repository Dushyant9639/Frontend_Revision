const API = "https://fakestoreapi.com";

export function getProducts() {
  return fetch(API + "/products")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load products");
      return res.json();
    });
}

export function getProduct(id) {
  return fetch(API + "/products/" + id)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load product details");
      return res.json();
    });
}

export function getCategories() {
  return fetch(API + "/products/categories")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load categories");
      return res.json();
    });
}

export function loginUser(username, password) {
  return fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then((res) => {
    if (!res.ok) return res.json().then((j) => { throw new Error(j || "Login failed"); });
    return res.json();
  });
}

export function checkout(cart, token) {
  return fetch(API + "/carts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      userId: 1,
      date: new Date().toISOString(),
      products: cart.map(item => ({ productId: item.id, quantity: item.qty }))
    })
  })
  .then((res) => {
    if (!res.ok) throw new Error("Checkout failed");
    return res.json();
  });
}
