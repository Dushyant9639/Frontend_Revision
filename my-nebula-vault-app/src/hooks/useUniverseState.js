// src/hooks/useUniverseState.js
import { useState, useEffect } from 'react';
import { UNIVERSES, INITIAL_UNIVERSE_STATE, STORAGE_KEYS } from '../utils/constants';

export const useUniverseState = () => {
  const [activeUniverse, setActiveUniverse] = useState('artifacts');
  const [universeStates, setUniverseStates] = useState(() => {
    const initial = {};
    UNIVERSES.forEach(universe => {
      initial[universe] = { ...INITIAL_UNIVERSE_STATE };
    });
    return initial;
  });

  // Load state from localStorage on mount
  useEffect(() => {
    UNIVERSES.forEach(universe => {
      const saved = localStorage.getItem(STORAGE_KEYS.getUniverseKey(universe));
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setUniverseStates(prev => ({
            ...prev,
            [universe]: { ...prev[universe], ...parsed }
          }));
        } catch (e) {
          console.error('Error parsing saved state:', e);
        }
      }
    });
    
    const savedActive = localStorage.getItem(STORAGE_KEYS.ACTIVE_UNIVERSE);
    if (savedActive && UNIVERSES.includes(savedActive)) {
      setActiveUniverse(savedActive);
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    UNIVERSES.forEach(universe => {
      const state = universeStates[universe];
      const toSave = {
        page: state.page,
        filter: state.filter,
        frozen: state.frozen
      };
      localStorage.setItem(
        STORAGE_KEYS.getUniverseKey(universe),
        JSON.stringify(toSave)
      );
    });
    localStorage.setItem(STORAGE_KEYS.ACTIVE_UNIVERSE, activeUniverse);
  }, [universeStates, activeUniverse]);

  const updateUniverse = (universe, updates) => {
    setUniverseStates(prev => ({
      ...prev,
      [universe]: { ...prev[universe], ...updates }
    }));
  };

  return {
    activeUniverse,
    setActiveUniverse,
    universeStates,
    setUniverseStates,
    updateUniverse
  };
};