'use client';

import React from 'react';
import { X, Heart, RotateCcw } from 'lucide-react';
import { SwipeAction } from '@/types';

interface ControlsProps {
  onSwipe: (action: SwipeAction) => void;
  onReset: () => void;
  disabled?: boolean;
  hasCards: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  onSwipe,
  onReset,
  disabled = false,
  hasCards,
}) => {
  return (
    <div className="flex flex-col items-center gap-3 w-full px-6 pt-3 pb-2 select-none">
      <div className="flex items-center justify-center gap-6 w-full max-w-xs">
        {/* Pass Button */}
        <button
          onClick={() => onSwipe('pass')}
          disabled={disabled || !hasCards}
          aria-label="Pass profile (Left arrow)"
          title="Pass (Left Arrow)"
          className="group relative w-14 h-14 rounded-full bg-stone-100 hover:bg-stone-200 border border-stone-200/80 shadow-subtle flex items-center justify-center text-stone-600 hover:text-stone-900 transition-all active:scale-92 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <X className="w-6 h-6 stroke-[2.2] group-hover:scale-110 transition-transform" />
        </button>

        {/* Small Reset Button for easy demoing */}
        <button
          onClick={onReset}
          disabled={disabled}
          aria-label="Reset deck demo"
          title="Reset deck demo"
          className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 border border-stone-200/60 flex items-center justify-center text-stone-500 hover:text-stone-800 transition-all active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Like Button */}
        <button
          onClick={() => onSwipe('like')}
          disabled={disabled || !hasCards}
          aria-label="Like profile (Right arrow)"
          title="Like (Right Arrow)"
          className="group relative w-14 h-14 rounded-full bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-500/25 flex items-center justify-center text-white transition-all active:scale-92 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Heart className="w-6 h-6 fill-white stroke-white group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Subtle keyboard shortcuts hint for desktop */}
      <div className="hidden md:flex items-center gap-4 text-[11px] text-stone-400 font-medium">
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-stone-200/70 border border-stone-300/80 font-mono text-[10px] text-stone-600">
            ←
          </kbd>{' '}
          Pass
        </span>
        <span className="text-stone-300">•</span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-stone-200/70 border border-stone-300/80 font-mono text-[10px] text-stone-600">
            →
          </kbd>{' '}
          Like
        </span>
      </div>
    </div>
  );
};
