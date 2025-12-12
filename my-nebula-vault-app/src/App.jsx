// src/App.jsx
import React, { useState, useRef, useCallback } from 'react';
import { db } from './services/firebase';
import { useUniverseState } from './hooks/useUniverseState';
import { useFirebaseRealtime } from './hooks/useFirebaseRealtime';
import Header from './components/Header';
import UniverseTab from './components/UniverseTab';
import UniverseContent from './components/UniverseContent';
import { UNIVERSES } from './utils/constants';
import './App.css';

function App() {
  const [pulseActive, setPulseActive] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  
  const pulseTimeoutRef = useRef(null);
  const scrollPositions = useRef({ artifacts: 0, creatures: 0, logs: 0 });
  const updateBuffers = useRef({ artifacts: [], creatures: [], logs: [] });

  const {
    activeUniverse,
    setActiveUniverse,
    universeStates,
    setUniverseStates,
    updateUniverse
  } = useUniverseState();

  // Handle activity pulse
  const handlePulse = useCallback(() => {
    setPulseActive(true);
    if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current);
    pulseTimeoutRef.current = setTimeout(() => setPulseActive(false), 800);
  }, []);

  // Handle Firebase updates
  const handleFirebaseUpdate = useCallback((universe, items) => {
    setUniverseStates(prev => {
      const state = prev[universe];
      
      if (state.frozen) {
        // Buffer updates when frozen
        updateBuffers.current[universe] = items;
        return prev;
      }
      
      return {
        ...prev,
        [universe]: { ...state, items }
      };
    });
  }, [setUniverseStates]);

  // Set up Firebase realtime listeners
  useFirebaseRealtime(UNIVERSES, handleFirebaseUpdate, handlePulse);

  // Add new item to Firebase
  const handleAddItem = (text) => {
    const item = {
      text,
      created: new Date().toISOString(),
      timestamp: Date.now()
    };
    
    const universeRef = db.ref(activeUniverse);
    const newItemRef = db.push(universeRef);
    db.set(newItemRef, item);
  };

  // Toggle freeze mode
  const handleToggleFreeze = () => {
    const state = universeStates[activeUniverse];
    const newFrozen = !state.frozen;
    
    // If unfreezing, flush buffer
    if (!newFrozen && updateBuffers.current[activeUniverse].length > 0) {
      const bufferedItems = updateBuffers.current[activeUniverse];
      updateBuffers.current[activeUniverse] = [];
      updateUniverse(activeUniverse, { frozen: false, items: bufferedItems });
    } else {
      updateUniverse(activeUniverse, { frozen: newFrozen });
    }
  };

  // Handle filter change
  const handleFilterChange = (value) => {
    updateUniverse(activeUniverse, { filter: value, page: 1 });
  };

  // Handle page change
  const handlePageChange = (page) => {
    updateUniverse(activeUniverse, { page });
  };

  // Handle scroll
  const handleScroll = (e) => {
    scrollPositions.current[activeUniverse] = e.target.scrollTop;
  };

  // Toggle online/offline mode (mock)
  const handleToggleOnline = () => {
    setIsOnline(!isOnline);
    // In real implementation, this would affect Firebase connection
  };

  const currentState = universeStates[activeUniverse];
  const filteredItems = currentState.items.filter(item => 
    item.text.toLowerCase().includes(currentState.filter.toLowerCase())
  );
  const bufferedCount = updateBuffers.current[activeUniverse].length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <Header 
          pulseActive={pulseActive}
          isOnline={isOnline}
          onToggleOnline={handleToggleOnline}
        />

        {/* Universe Tabs */}
        <div className="flex gap-2 mb-6">
          {UNIVERSES.map(universe => (
            <UniverseTab
              key={universe}
              universe={universe}
              isActive={activeUniverse === universe}
              isFrozen={universeStates[universe].frozen}
              onClick={() => setActiveUniverse(universe)}
            />
          ))}
        </div>

        {/* Main Content */}
        <UniverseContent
          universe={activeUniverse}
          state={currentState}
          onAddItem={handleAddItem}
          onFilterChange={handleFilterChange}
          onPageChange={handlePageChange}
          onToggleFreeze={handleToggleFreeze}
          scrollPosition={scrollPositions.current[activeUniverse]}
          onScroll={handleScroll}
        />

        {/* Status Bar */}
        <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
          <div>
            {filteredItems.length} items
            {currentState.frozen && bufferedCount > 0 && ` • ${bufferedCount} buffered updates`}
            {!isOnline && ' • Offline mode active'}
          </div>
          <div>
            State persisted to localStorage
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;