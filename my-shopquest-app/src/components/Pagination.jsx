// src/components/Pagination.jsx
import React from "react";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  // show a reasonable small range for UX
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page === 1}>Prev</button>

      {start > 1 && <button className="page-number" onClick={() => onChange(1)}>1</button>}
      {start > 2 && <span className="dots">...</span>}

      {pages.map((p) => (
        <button key={p} className={"page-number " + (p === page ? "active" : "")} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}

      {end < totalPages - 1 && <span className="dots">...</span>}
      {end < totalPages && <button className="page-number" onClick={() => onChange(totalPages)}>{totalPages}</button>}

      <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page === totalPages}>Next</button>
    </div>
  );
}
