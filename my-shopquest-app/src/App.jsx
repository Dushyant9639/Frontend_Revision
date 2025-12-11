// src/App.jsx
import React, { useEffect, useState } from "react";
import { getProducts, getProduct, getCategories, loginUser, checkout } from "./api/api";

import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Login from "./components/Login";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import SearchHistory from "./components/SearchHistory";

import "./App.css";

const SEARCH_HISTORY_KEY = "search_history_v1";

function loadSearchHistory() {
  try {
    return JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function pushSearchHistory(term) {
  if (!term || !term.trim()) return;
  try {
    const raw = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || "[]");
    const filtered = raw.filter((t) => t !== term);
    filtered.unshift(term);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(filtered.slice(0, 5)));
  } catch (e) {}
}

export default function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 8;
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [searchHistory, setSearchHistory] = useState(loadSearchHistory());

  // fetch products + categories on mount
  useEffect(() => {
    setLoading(true);
    Promise.all([getProducts(), getCategories()])
      .then(([prods, cats]) => {
        setAllProducts(prods || []);
        setCategories(cats || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // filter + paginate whenever inputs change
  useEffect(() => {
    let filtered = allProducts.slice();

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (search && search.trim() !== "") {
      const q = search.toLowerCase();
      filtered = filtered.filter((p) =>
        (p.title || "").toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q)
      );
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const newPage = Math.min(Math.max(1, page), totalPages);
    const start = (newPage - 1) * perPage;
    setVisibleProducts(filtered.slice(start, start + perPage));
    setPage(newPage);
  }, [allProducts, search, page, selectedCategory]);

  // persist cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function viewProduct(id) {
    getProduct(id)
      .then((p) => setSelected(p))
      .catch((err) => {
        console.error(err);
        alert("Failed to load product details");
      });
  }

  function addToCart(product) {
    setCart((prev) => {
      const copy = prev.slice();
      const found = copy.find((i) => i.id === product.id);
      if (found) found.qty++;
      else copy.push({ id: product.id, title: product.title, price: product.price, qty: 1 });
      return copy;
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function doLogin(username, password) {
    return loginUser(username, password)
      .then((res) => {
        if (res && res.token) {
          localStorage.setItem("token", res.token);
          setToken(res.token);
          alert("Logged in");
        } else {
          throw new Error("Invalid login response");
        }
      })
      .catch((err) => {
        alert("Login failed: " + (err.message || err));
        throw err;
      });
  }

  function doLogout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  function doCheckout() {
    if (!token) return alert("Please login before checkout");
    if (cart.length === 0) return alert("Cart is empty");

    checkout(cart, token)
      .then((res) => {
        alert("Order placed (id: " + (res.id || "unknown") + ")");
        setCart([]);
      })
      .catch((err) => {
        console.error(err);
        alert("Checkout failed: " + (err.message || err));
      });
  }

  // when search submitted, store history
  function onSearchSubmit(term) {
    setSearch(term);
    pushSearchHistory(term);
    setSearchHistory(loadSearchHistory());
    setPage(1);
  }

  function onClearHistory() {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
    setSearchHistory([]);
  }

  // helper for SearchHistory to reuse a term
  function onUseHistory(term) {
    setSearch(term);
    setPage(1);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <h1>Pretty Shop</h1>
          <div className="muted">Small demo store • FakeStoreAPI</div>
        </div>

        <div className="header-right">
          <SearchBar
            value={search}
            onChange={setSearch}
            onSubmit={onSearchSubmit}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={(c) => { setSelectedCategory(c); setPage(1); }}
          />
          <div style={{ width: 12 }} />
          <Login onLogin={doLogin} token={token} onLogout={doLogout} />
        </div>
      </header>

      <main className="container">
        <div className="content">
          <div className="section">
            <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0 }}>Products</h2>
                <div className="muted">{allProducts.length} items • category: {selectedCategory || "All"}</div>
              </div>
              <div>
                <div className="muted">Showing {visibleProducts.length} items</div>
              </div>
            </div>

            {loading ? <div className="panel">Loading products...</div> : (
              <>
                <ProductList products={visibleProducts} onView={viewProduct} onAdd={addToCart} />
                <Pagination
                  page={page}
                  totalPages={Math.max(1, Math.ceil((selectedCategory || search ? (allProducts.filter((p) => {
                    if (selectedCategory && p.category !== selectedCategory) return false;
                    if (search && search.trim() !== "") {
                      const q = search.toLowerCase();
                      return (p.title || "").toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q);
                    }
                    return true;
                  }).length) : allProducts.length) / perPage))}
                  onChange={(p) => setPage(p)}
                />
              </>
            )}
          </div>

          <aside className="sidebar">
            <ProductDetails product={selected} onAdd={addToCart} />
            <Cart cart={cart} onRemove={removeFromCart} onCheckout={doCheckout} token={token} />
            <SearchHistory history={searchHistory} onSelect={onUseHistory} onClear={onClearHistory} />
          </aside>
        </div>
      </main>

    </div>
  );
}
