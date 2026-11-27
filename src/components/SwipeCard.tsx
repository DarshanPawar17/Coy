'use client';

import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Profile, SwipeAction } from '@/types';
import { MapPin, GraduationCap, Sparkles, Info, X } from 'lucide-react';

interface SwipeCardProps {
  profile: Profile;
  onSwipe: (action: SwipeAction) => void;
  isFront: boolean;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ profile, onSwipe, isFront }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-14, 14]);
  const opacity = useTransform(x, [-300, -200, 0, 200, 300], [0.3, 1, 1, 1, 0.3]);

  // Stamp opacities
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-20, -100], [0, 1]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 95;
    const velocityThreshold = 450;

    if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      onSwipe('like');
    } else if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      onSwipe('pass');
    }
  };

  return (
    <motion.div
      className="absolute inset-0 select-none touch-none will-change-transform"
      style={{ x, rotate, opacity }}
      drag={isFront && !showDetails ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={handleDragEnd}
      transition={{ type: 'spring', damping: 25, stiffness: 280 }}
    >
      <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-stone-900 border border-stone-200/40 shadow-card">
        {/* Cover Photo */}
        <div className="relative w-full h-full bg-stone-800">
          <img
            src={profile.photo}
            alt={profile.name}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            draggable={false}
          />

          {/* Fallback skeleton while loading image */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-stone-850 animate-pulse flex items-center justify-center text-stone-500">
              <Sparkles className="w-8 h-8 opacity-40 animate-spin" />
            </div>
          )}

          {/* Vignette / Gradients for typography contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10 pointer-events-none" />
        </div>

        {/* Stamps overlay: LIKE */}
        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute top-8 left-8 pointer-events-none z-30"
        >
          <div className="px-4 py-1.5 rounded-xl border-2 border-emerald-400 bg-emerald-500/20 backdrop-blur-sm -rotate-12 shadow-lg">
            <span className="text-emerald-300 font-bold tracking-widest text-lg uppercase font-sans">
              LIKE
            </span>
          </div>
        </motion.div>

        {/* Stamps overlay: NOPE */}
        <motion.div
          style={{ opacity: nopeOpacity }}
          className="absolute top-8 right-8 pointer-events-none z-30"
        >
          <div className="px-4 py-1.5 rounded-xl border-2 border-rose-400 bg-rose-500/20 backdrop-blur-sm rotate-12 shadow-lg">
            <span className="text-rose-300 font-bold tracking-widest text-lg uppercase font-sans">
              PASS
            </span>
          </div>
        </motion.div>

        {/* Card Header Tag: Distance / Campus */}
        <div className="absolute top-5 left-5 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-white/90 text-xs font-medium">
          <MapPin className="w-3 h-3 text-rose-400" />
          <span>{profile.distance || profile.city}</span>
        </div>

        {/* Info Toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowDetails(!showDetails);
          }}
          aria-label="View profile details"
          className="absolute top-5 right-5 z-20 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 transition-transform active:scale-95"
        >
          <Info className="w-4 h-4" />
        </button>

        {/* Card Bottom Content */}
        <div className="absolute bottom-0 inset-x-0 p-6 z-20 flex flex-col gap-2.5 text-white">
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm font-sans">
              {profile.name}
            </h2>
            <span className="text-xl font-light text-white/80">
              {profile.age}
            </span>
          </div>

          <div className="flex items-center gap-2 text-white/85 text-xs font-medium tracking-wide">
            <GraduationCap className="w-3.5 h-3.5 text-rose-300 shrink-0" />
            <span className="truncate">{profile.college}</span>
            {profile.major && (
              <>
                <span className="text-white/40">•</span>
                <span className="text-white/70 truncate">{profile.major}</span>
              </>
            )}
          </div>

          <p className="text-sm text-white/80 line-clamp-2 leading-relaxed font-light mt-0.5">
            {profile.bio}
          </p>

          {/* Interest Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {profile.interests.slice(0, 3).map((interest, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/15 backdrop-blur-md text-white/95 border border-white/10 font-medium"
              >
                {interest}
              </span>
            ))}
            {profile.interests.length > 3 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-white/10 text-white/70">
                +{profile.interests.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Expandable Details Sheet */}
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="absolute inset-0 bg-stone-900/95 backdrop-blur-xl z-40 p-6 flex flex-col justify-between overflow-y-auto text-white rounded-[28px]"
          >
            <div>
              <div className="flex items-start justify-between pb-4 border-b border-stone-800">
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl font-bold text-white">{profile.name}</h3>
                    <span className="text-xl text-stone-400 font-light">{profile.age}</span>
                  </div>
                  <p className="text-xs text-rose-400 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {profile.city} • {profile.distance || 'Nearby'}
                  </p>
                </div>
                <button
                  onClick={() => setShowDetails(false)}
                  className="w-8 h-8 rounded-full bg-stone-800 text-stone-300 flex items-center justify-center hover:bg-stone-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                    Education
                  </span>
                  <p className="text-sm text-stone-200 mt-1 font-medium">
                    {profile.college} {profile.major ? `— ${profile.major}` : ''}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                    About
                  </span>
                  <p className="text-sm text-stone-300 mt-1 leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                    Interests & Vibes
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {profile.interests.map((interest, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-xs bg-stone-800 text-stone-200 border border-stone-700/60"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-800 flex gap-3">
              <button
                onClick={() => {
                  setShowDetails(false);
                  onSwipe('pass');
                }}
                className="flex-1 py-3 rounded-2xl bg-stone-800 text-stone-300 font-medium text-sm hover:bg-stone-700 active:scale-98 transition"
              >
                Pass
              </button>
              <button
                onClick={() => {
                  setShowDetails(false);
                  onSwipe('like');
                }}
                className="flex-1 py-3 rounded-2xl bg-rose-600 text-white font-medium text-sm hover:bg-rose-500 active:scale-98 transition shadow-lg shadow-rose-600/30"
              >
                Like
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
