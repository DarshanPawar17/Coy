'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MatchRecord } from '@/types';
import { Heart, MessageCircle, ArrowRight } from 'lucide-react';

interface MatchModalProps {
  match: MatchRecord | null;
  onClose: () => void;
  onOpenChat: (match: MatchRecord) => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({ match, onClose, onOpenChat }) => {
  useEffect(() => {
    if (match) {
      // Fire subtle, elegant celebratory confetti
      const end = Date.now() + 800;
      const colors = ['#f43f5e', '#fda4af', '#fecdd3', '#ffffff'];

      (function frame() {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0.2, y: 0.6 },
          colors,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 0.8, y: 0.6 },
          colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  }, [match]);

  if (!match) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 24, stiffness: 280 }}
          className="relative w-full max-w-sm rounded-[32px] bg-stone-900 border border-stone-800 p-8 text-center text-white shadow-modal z-10 flex flex-col items-center"
        >
          {/* Subtle glowing halo */}
          <div className="absolute -top-12 -inset-x-0 mx-auto w-32 h-32 bg-rose-500/20 blur-3xl pointer-events-none rounded-full" />

          {/* Heading */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-1"
          >
            <span className="text-xs uppercase tracking-widest text-rose-400 font-semibold">
              Mutual Connection
            </span>
            <h2 className="text-3xl font-serif italic font-bold tracking-tight text-white mt-1">
              It&apos;s a Match!
            </h2>
          </motion.div>

          <p className="text-sm text-stone-300 font-light mt-1 max-w-xs leading-relaxed">
            You and <span className="text-white font-medium">{match.profile.name}</span> liked each other.
          </p>

          {/* Overlapping Avatars */}
          <div className="relative flex items-center justify-center my-7 h-28 w-52">
            {/* User Avatar */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: -18, opacity: 1 }}
              transition={{ delay: 0.15, type: 'spring' }}
              className="relative w-24 h-24 rounded-full border-4 border-stone-900 overflow-hidden shadow-xl ring-2 ring-stone-700/60"
            >
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80"
                alt="You"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Matched Profile Avatar */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 18, opacity: 1 }}
              transition={{ delay: 0.15, type: 'spring' }}
              className="relative w-24 h-24 rounded-full border-4 border-stone-900 overflow-hidden shadow-xl ring-2 ring-rose-500/60"
            >
              <img
                src={match.profile.photo}
                alt={match.profile.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Central Heart Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.28, type: 'spring', stiffness: 350 }}
              className="absolute z-20 w-10 h-10 rounded-full bg-rose-500 border-2 border-stone-900 flex items-center justify-center shadow-lg"
            >
              <Heart className="w-5 h-5 fill-white text-white" />
            </motion.div>
          </div>

          <p className="text-xs text-stone-400 mb-6 italic">
            Coy only reveals likes when the feeling is 100% mutual.
          </p>

          {/* Action Buttons */}
          <div className="w-full flex flex-col gap-2.5">
            <button
              onClick={() => onOpenChat(match)}
              className="w-full py-3.5 px-5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-medium text-sm transition-all shadow-md shadow-rose-500/30 flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Say Hello to {match.profile.name}</span>
            </button>

            <button
              onClick={onClose}
              className="w-full py-3 px-5 rounded-2xl bg-stone-800 hover:bg-stone-700/80 text-stone-300 font-medium text-sm transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
            >
              <span>Keep Swiping</span>
              <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
