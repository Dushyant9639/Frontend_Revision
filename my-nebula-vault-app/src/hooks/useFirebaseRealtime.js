// src/hooks/useFirebaseRealtime.js
import { useEffect, useRef } from 'react';
import { db } from '../services/firebase';

export const useFirebaseRealtime = (universes, onUpdate, onPulse) => {
  const updateBuffers = useRef({});
  const listeners = useRef({});

  useEffect(() => {
    // Initialize buffers
    universes.forEach(universe => {
      updateBuffers.current[universe] = [];
    });

    // Set up listeners for each universe
    universes.forEach(universe => {
      const universeRef = db.ref(universe);
      
      const callback = (snapshot) => {
        const data = snapshot.val();
        const items = data ? Object.values(data) : [];
        items.sort((a, b) => b.timestamp - a.timestamp);
        
        // Trigger activity pulse
        if (onPulse) onPulse();
        
        // Send update to parent
        onUpdate(universe, items);
      };
      
      db.onValue(universeRef, callback);
      listeners.current[universe] = { ref: universeRef, callback };
    });

    // Cleanup listeners on unmount
    return () => {
      universes.forEach(universe => {
        const listener = listeners.current[universe];
        if (listener) {
          db.off(listener.ref, 'value', listener.callback);
        }
      });
    };
  }, [universes, onUpdate, onPulse]);

  return updateBuffers;
};