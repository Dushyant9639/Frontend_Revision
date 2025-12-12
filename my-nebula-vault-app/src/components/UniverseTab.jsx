// src/components/UniverseTab.jsx
import React from 'react';
import { Sparkles, Bug, Scroll, Pause } from 'lucide-react';

const UniverseIcon = ({ type }) => {
  const icons = {
    artifacts: Sparkles,
    creatures: Bug,
    logs: Scroll
  };
  const Icon = icons[type];
  return <Icon className="w-5 h-5" />;
};

const UniverseTab = ({ universe, isActive, isFrozen, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-t-lg font-medium transition-all ${
        isActive
          ? 'bg-slate-800 text-cyan-400 border-t-2 border-cyan-400'
          : 'bg-slate-800/30 text-slate-400 hover:bg-slate-800/50'
      }`}
    >
      <UniverseIcon type={universe} />
      <span className="capitalize">{universe}</span>
      {isFrozen && <Pause className="w-4 h-4 text-yellow-400" />}
    </button>
  );
};

export default UniverseTab;