'use client';

import React from 'react';
import { Home, Compass, Heart } from 'lucide-react';

export type TabType = 'home' | 'discover' | 'matches';

interface TabBarProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  matchesCount: number;
  feedCount: number;
}

export const TabBar: React.FC<TabBarProps> = ({
  activeTab,
  onChangeTab,
  matchesCount,
  feedCount,
}) => {
  return (
    <nav className="h-16 bg-white/95 backdrop-blur-md border-t border-stone-200/70 px-6 flex items-center justify-around select-none">
      {/* Home Tab (Placeholder as per assignment) */}
      <button
        onClick={() => onChangeTab('home')}
        className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer py-1 px-4 rounded-xl ${
          activeTab === 'home'
            ? 'text-stone-900 font-semibold'
            : 'text-stone-400 hover:text-stone-600'
        }`}
      >
        <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
        <span className="text-[10px] tracking-wide">Home</span>
      </button>

      {/* Discover Tab (Core swipe experience) */}
      <button
        onClick={() => onChangeTab('discover')}
        className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer py-1 px-4 rounded-xl ${
          activeTab === 'discover'
            ? 'text-rose-600 font-semibold'
            : 'text-stone-400 hover:text-stone-600'
        }`}
      >
        <div className="relative">
          <Compass className={`w-5 h-5 ${activeTab === 'discover' ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
          {feedCount > 0 && (
            <span className="absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-rose-500 text-white">
              {feedCount}
            </span>
          )}
        </div>
        <span className="text-[10px] tracking-wide">Discover</span>
      </button>

      {/* Matches Tab (Mutual matches) */}
      <button
        onClick={() => onChangeTab('matches')}
        className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer py-1 px-4 rounded-xl ${
          activeTab === 'matches'
            ? 'text-rose-600 font-semibold'
            : 'text-stone-400 hover:text-stone-600'
        }`}
      >
        <div className="relative">
          <Heart
            className={`w-5 h-5 ${
              activeTab === 'matches'
                ? 'fill-rose-500 stroke-rose-500'
                : 'stroke-[1.8]'
            }`}
          />
          {matchesCount > 0 && (
            <span className="absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-rose-500 text-white animate-pulse">
              {matchesCount}
            </span>
          )}
        </div>
        <span className="text-[10px] tracking-wide">Matches</span>
      </button>
    </nav>
  );
};
