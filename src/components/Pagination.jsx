import React from "react";

export default function Pagination({ page, setPage, totalPages }) {
  const pages = [];
  const tp = totalPages || 10;

  const start = Math.max(1, page - 2);
  const end = Math.min(tp, page + 2);

  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => setPage((p) => Math.max(1, p - 1))}
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={p === page ? "active" : ""}
          onClick={() => setPage(p)}
        >
          {p}
        </button>
      ))}

      <button
        disabled={page === tp}
        onClick={() => setPage((p) => Math.min(tp, p + 1))}
      >
        Next
      </button>
    </div>
  );
}
