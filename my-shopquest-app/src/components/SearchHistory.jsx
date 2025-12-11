// src/components/SearchHistory.jsx
import React from "react";

export default function SearchHistory({ history = [], onSelect, onClear }) {
  if (!history || history.length === 0) {
    return (
      <div className="panel">
        <h4>Search History</h4>
        <div className="muted">No recent searches</div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0 }}>Search History</h4>
        <button className="small-btn" onClick={onClear}>Clear</button>
      </div>

      <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {history.map((h, i) => (
          <button key={i} className="chip" onClick={() => onSelect(h)}>{h}</button>
        ))}
      </div>
    </div>
  );
}
