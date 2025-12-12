// src/components/Header.jsx
import React from 'react';
import { Database, Zap } from 'lucide-react';

const Header = ({ pulseActive, isOnline, onToggleOnline }) => {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Database className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          NebulaVault
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Activity Pulse */}
        <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg">
          <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
            pulseActive 
              ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50 scale-150' 
              : 'bg-slate-600'
          }`} />
          <span className="text-sm text-slate-400">Activity Pulse</span>
        </div>
        
        {/* Online/Offline Toggle */}
        <button
          onClick={onToggleOnline}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            !isOnline 
              ? 'bg-red-500/20 text-red-400 border border-red-500/50' 
              : 'bg-green-500/20 text-green-400 border border-green-500/50'
          }`}
        >
          <Zap className="w-4 h-4" />
          {isOnline ? 'Online' : 'Offline'}
        </button>
      </div>
    </div>
  );
};

export default Header;