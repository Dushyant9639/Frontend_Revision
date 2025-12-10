import React, { useState, useRef, useEffect } from "react";

export default function SearchBar({
  query,
  setQuery,
  mode,
  setMode
}) {
  const [local, setLocal] = useState(query);
  const timer = useRef(null);

  useEffect(() => setLocal(query), [query]);

  function handleChange(e) {
    const value = e.target.value;
    setLocal(value);

    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setQuery(value);
    }, 350);
  }

  return (
    <div className="searchbar">
      <input
        type="text"
        placeholder="Search posts, bodies, authors…"
        value={local}
        onChange={handleChange}
      />

      <select value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="title">Title-only</option>
        <option value="full">Full-text</option>
        <option value="fuzzy">Fuzzy</option>
      </select>
    </div>
  );
}
