// src/components/UniverseContent.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import ItemsList from './ItemsList';
import Pagination from './Pagination';
import { ITEMS_PER_PAGE } from '../utils/constants';

const UniverseContent = ({ 
  universe, 
  state, 
  onAddItem, 
  onFilterChange, 
  onPageChange,
  onToggleFreeze,
  scrollPosition,
  onScroll
}) => {
  const [newItemText, setNewItemText] = useState('');
  const scrollContainerRef = useRef(null);

  // Restore scroll position when universe changes
  useEffect(() => {
    if (scrollContainerRef.current && scrollPosition !== undefined) {
      scrollContainerRef.current.scrollTop = scrollPosition;
    }
  }, [universe, scrollPosition]);

  const handleAddItem = () => {
    if (!newItemText.trim()) return;
    onAddItem(newItemText);
    setNewItemText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  };

  // Filter and paginate items
  const filteredItems = state.items.filter(item => 
    item.text.toLowerCase().includes(state.filter.toLowerCase())
  );
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const paginatedItems = filteredItems.slice(
    (state.page - 1) * ITEMS_PER_PAGE,
    state.page * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
      {/* Controls */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={`Add new ${universe.slice(0, -1)}...`}
          className="flex-1 bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />
        <button
          onClick={handleAddItem}
          className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
        >
          Create
        </button>
        <button
          onClick={onToggleFreeze}
          className={`px-6 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            state.frozen
              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {state.frozen ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          {state.frozen ? 'Unfreeze' : 'Freeze'}
        </button>
      </div>

      {/* Filter */}
      <input
        type="text"
        value={state.filter}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Filter items..."
        className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 mb-4 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
      />

      {/* Items List */}
      <ItemsList 
        items={paginatedItems}
        onScroll={onScroll}
        scrollRef={scrollContainerRef}
      />

      {/* Pagination */}
      <Pagination 
        currentPage={state.page}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default UniverseContent;