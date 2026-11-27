'use client';

import React from 'react';
import { Profile } from '@/types';
import { GraduationCap } from 'lucide-react';

interface BackgroundCardProps {
  profile: Profile;
}

export const BackgroundCard: React.FC<BackgroundCardProps> = ({ profile }) => {
  return (
    <div
      className="absolute inset-0 rounded-[28px] overflow-hidden bg-stone-900 border border-stone-200/30 shadow-card transition-all duration-300 pointer-events-none select-none"
      style={{
        transform: 'scale(0.95) translateY(12px)',
        opacity: 0.9,
      }}
    >
      <div className="relative w-full h-full bg-stone-800">
        <img
          src={profile.photo}
          alt={profile.name}
          className="w-full h-full object-cover filter brightness-[0.92]"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

        <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col gap-2 text-white">
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
              {profile.name}
            </h2>
            <span className="text-xl font-light text-white/80">
              {profile.age}
            </span>
          </div>

          <div className="flex items-center gap-2 text-white/80 text-xs">
            <GraduationCap className="w-3.5 h-3.5 text-rose-300 shrink-0" />
            <span className="truncate">{profile.college}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
