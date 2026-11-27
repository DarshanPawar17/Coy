'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Shield, Compass, Zap, Target, ArrowRight } from 'lucide-react';

interface PartAModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PartAModal: React.FC<PartAModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl max-h-[90vh] rounded-[28px] bg-stone-900 border border-stone-800 text-stone-100 shadow-modal z-10 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-7 py-5 border-b border-stone-800 bg-stone-900/90 backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase tracking-wider">
                  Assignment Part A
                </span>
                <span className="text-xs text-stone-400">Product Strategy Proposal</span>
              </div>
              <h2 className="text-xl font-bold font-sans text-white mt-1">
                Two Core Features for Coy
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition active:scale-95 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-7 py-6 space-y-7 text-sm leading-relaxed text-stone-300">
            {/* Context & App Audit Summary */}
            <div className="p-4 rounded-2xl bg-stone-850 border border-stone-800/80">
              <h3 className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                Coy Product Understanding & Core Promise
              </h3>
              <p className="text-xs text-stone-300 leading-normal">
                After walking through Coy’s live product (<span className="text-white font-medium">Phone OTP, adding secret crush, email verification, invite link, and extra-slots screen</span>), Coy’s foundational magic lies in <strong>Double-Blind Asymmetric Privacy</strong>: eliminating social embarrassment by strictly concealing interest until a 100% reciprocal match exists.
              </p>
            </div>

            {/* Feature 1 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h4 className="text-base font-bold text-white">
                  Zero-Knowledge Proximity Clues (&quot;Campus Whisper Signals&quot;)
                </h4>
              </div>

              <div className="pl-9 space-y-2">
                <div>
                  <span className="text-xs font-semibold text-stone-200 uppercase tracking-wider block mb-1">
                    What it is:
                  </span>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    Instead of revealing the crush identity (which would violate Coy’s core promise), Coy delivers aggregate, anonymous signals when someone is placed on a crush list: <em>&quot;Someone in your college major / graduation year has you in their Coy vault&quot;</em> or <em>&quot;You have 2 secret admirers on campus.&quot;</em>
                  </p>
                </div>

                <div className="pt-1">
                  <span className="text-xs font-semibold text-stone-200 uppercase tracking-wider block mb-1">
                    Why it is required:
                  </span>
                  <ul className="text-xs text-stone-300 space-y-1.5 list-disc list-inside">
                    <li>
                      <strong>Solves the Cold-Start Inactivity Problem:</strong> In pure double-blind matching, users who haven’t matched yet feel the app is &quot;dead&quot;. Knowing an anonymous admirer exists triggers immediate viral curiosity and retention.
                    </li>
                    <li>
                      <strong>Powers the Viral Loop Without Spam:</strong> Rather than spamming generic invite links to friends, users share links with their immediate social circle to test who it might be.
                    </li>
                    <li>
                      <strong>Accelerates Extra-Slots Conversion:</strong> Once a user knows they are liked, their perceived likelihood of a match spikes, creating a natural incentive to unlock extra slots.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="h-px bg-stone-800" />

            {/* Feature 2 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <h4 className="text-base font-bold text-white">
                  Double-Blind Icebreakers &amp; Smart Slot Recovery
                </h4>
              </div>

              <div className="pl-9 space-y-2">
                <div>
                  <span className="text-xs font-semibold text-stone-200 uppercase tracking-wider block mb-1">
                    What it is:
                  </span>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    A two-fold feature designed for match activation and slot health:
                    (A) <strong>Interactive Blind Prompts:</strong> Upon matching, both users answer a rapid 2-question campus prompt (e.g. favorite campus coffee spot, weekend vibe) that only reveals when both complete it, eliminating first-message paralysis.
                    (B) <strong>14-Day Inactive Slot Recovery:</strong> If an added crush never joins or responds after 14 days, the slot gracefully unlocks for recycling, with an anonymous expiring nudge sent to their phone.
                  </p>
                </div>

                <div className="pt-1">
                  <span className="text-xs font-semibold text-stone-200 uppercase tracking-wider block mb-1">
                    Why it is required:
                  </span>
                  <ul className="text-xs text-stone-300 space-y-1.5 list-disc list-inside">
                    <li>
                      <strong>Eliminates the 60% &quot;Dead Match&quot; Drop-off:</strong> College users freeze when staring at an empty chat window. A shared micro-game removes social tension instantly.
                    </li>
                    <li>
                      <strong>Prevents Slot Trapping:</strong> Users with limited free slots (e.g. 3-5 slots) get stuck when their crushes are inactive. Slot recovery keeps the user engaged in the app long term.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-7 py-4 border-t border-stone-800 bg-stone-900/90 flex items-center justify-between">
            <span className="text-[11px] text-stone-500">
              Document also saved to PART_A_PRODUCT_PROPOSAL.md
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium text-white transition active:scale-95"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
