// src/components/Pagination.jsx
import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-slate-700 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-600 transition-colors"
      >
        Previous
      </button>
      <span className="text-slate-400 mx-4">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-slate-700 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-600 transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;