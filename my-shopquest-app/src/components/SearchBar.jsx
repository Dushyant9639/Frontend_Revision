// src/components/SearchBar.jsx
import React from "react";

export default function SearchBar({ value, onChange, onSubmit, categories = [], selectedCategory, onCategoryChange }) {
  return (
    <form
      className="search-bar"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
      }}
    >
      <input
        className="search-input"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="category-select"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <button className="btn" type="submit">Search</button>
    </form>
  );
}
