// src/components/ItemsList.jsx
import React from 'react';

const ItemsList = ({ items, onScroll, scrollRef }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        No items in this universe yet. Create the first one!
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      onScroll={onScroll}
      className="space-y-3 max-h-96 overflow-y-auto mb-4 pr-2"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 hover:border-cyan-500/50 transition-colors"
        >
          <p className="text-white mb-2">{item.text}</p>
          <p className="text-xs text-slate-500">
            {new Date(item.created).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ItemsList;