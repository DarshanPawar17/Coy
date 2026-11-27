'use client';

import React from 'react';
import { Lock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface HomeViewProps {
  onGoToDiscover: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onGoToDiscover }) => {
  return (
    <div className="flex flex-col h-full bg-[#faf8f5] text-stone-900 select-none p-6 justify-between">
      {/* Top Header Placeholder */}
      <div className="pt-4">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200/60">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-stone-900 font-sans">
              Crushes
            </h1>
            <p className="text-xs text-stone-500 mt-0.5">
              Coy&apos;s Core Secret Vault
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 border border-stone-200/80 text-stone-600 text-xs font-medium">
            <Lock className="w-3 h-3 text-stone-500" />
            <span>Encrypted</span>
          </div>
        </div>
      </div>

      {/* Blank / Placeholder notice as specified in assignment */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-xs mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400 mb-4 shadow-subtle">
          <ShieldCheck className="w-8 h-8 text-stone-500" />
        </div>

        <h2 className="text-base font-semibold text-stone-900 font-sans">
          Placeholder Home Tab
        </h2>
        <p className="text-xs text-stone-500 mt-2 leading-relaxed font-light">
          As required by the assignment specification, the existing Coy experience remains in this placeholder tab.
        </p>

        <div className="mt-6 w-full p-4 rounded-2xl bg-white border border-stone-200/80 shadow-subtle text-left">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Tab is Ready</span>
          </div>
          <p className="text-[11px] text-stone-600 leading-normal">
            Head to the Discover tab to experience the swipe gestures, mutual matching logic, and profile deck.
          </p>
        </div>

        <button
          onClick={onGoToDiscover}
          className="mt-6 px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition active:scale-95 flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <span>Explore Discover Tab</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Footer subtle brand mark */}
      <div className="text-center pb-2 text-[11px] text-stone-400 font-serif italic">
        Coy • Double-Blind Secret Matching
      </div>
    </div>
  );
};
