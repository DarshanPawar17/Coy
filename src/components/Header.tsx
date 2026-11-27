'use client';

import React from 'react';
import { Sparkles, FileText, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onOpenPartA: () => void;
  onReset: () => void;
  remainingCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPartA,
  onReset,
  remainingCount,
}) => {
  return (
    <header className="px-5 py-3.5 bg-white/90 backdrop-blur-md border-b border-stone-200/70 flex items-center justify-between select-none">
      {/* Brand Title */}
      <div className="flex items-center gap-2">
        <div className="flex items-baseline">
          <span className="text-xl font-bold tracking-tight text-stone-900 font-sans">
            coy
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 ml-0.5 inline-block" />
        </div>
        <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200/70">
          Discover
        </span>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-2">
        {/* Part A Proposal Pill */}
        <button
          onClick={onOpenPartA}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200/80 text-rose-700 text-xs font-medium transition active:scale-95 cursor-pointer"
          title="View Part A: Two Core Features Proposal"
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Part A</span> Proposal
        </button>

        {/* Quick Reset */}
        <button
          onClick={onReset}
          className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition active:scale-95 cursor-pointer"
          title="Reset Demo Deck"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
