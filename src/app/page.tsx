'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Profile, MatchRecord, SwipeAction } from '@/types';
import { Header } from '@/components/Header';
import { TabBar, TabType } from '@/components/TabBar';
import { SwipeCard } from '@/components/SwipeCard';
import { BackgroundCard } from '@/components/BackgroundCard';
import { Controls } from '@/components/Controls';
import { MatchModal } from '@/components/MatchModal';
import { MatchesView } from '@/components/MatchesView';
import { HomeView } from '@/components/HomeView';
import { PartAModal } from '@/components/PartAModal';
import { Sparkles, RotateCcw, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('discover');
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [swiping, setSwiping] = useState(false);

  // Modals state
  const [currentMatch, setCurrentMatch] = useState<MatchRecord | null>(null);
  const [isPartAOpen, setIsPartAOpen] = useState(false);
  const [activeChatMatch, setActiveChatMatch] = useState<MatchRecord | null>(null);

  // Fetch feed and matches on mount
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [feedRes, matchesRes] = await Promise.all([
        fetch('/api/feed'),
        fetch('/api/matches'),
      ]);

      const feedData = await feedRes.json();
      const matchesData = await matchesRes.json();

      if (feedData.success) {
        setProfiles(feedData.profiles || []);
      }
      if (matchesData.success) {
        setMatches(matchesData.matches || []);
      }
    } catch (err) {
      console.error('Failed to load Coy data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle Swipe Action
  const handleSwipe = async (action: SwipeAction) => {
    if (profiles.length === 0 || swiping) return;

    const currentProfile = profiles[0];
    setSwiping(true);

    // Optimistically update feed UI
    setProfiles((prev) => prev.slice(1));

    try {
      const res = await fetch('/api/swipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileId: currentProfile.id,
          action,
        }),
      });

      const data = await res.json();

      if (data.success && data.matched && data.match) {
        // Trigger Match Modal!
        setCurrentMatch(data.match);
        setMatches((prev) => [data.match, ...prev]);
      }
    } catch (err) {
      console.error('Error posting swipe:', err);
    } finally {
      setSwiping(false);
    }
  };

  // Reset Demo Deck
  const handleReset = async () => {
    try {
      setLoading(true);
      await fetch('/api/reset', { method: 'POST' });
      await loadData();
    } catch (err) {
      console.error('Failed to reset demo:', err);
    } finally {
      setLoading(false);
    }
  };

  // Keyboard navigation for desktop: Left Arrow = Pass, Right Arrow = Like
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'discover' || currentMatch || isPartAOpen || activeChatMatch) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSwipe('pass');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSwipe('like');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, profiles, swiping, currentMatch, isPartAOpen, activeChatMatch]);

  return (
    <main className="w-full h-screen md:h-[844px] md:max-w-[400px] bg-[#faf8f5] md:rounded-[44px] overflow-hidden shadow-2xl border border-stone-800/20 flex flex-col relative select-none">
      {/* Mobile Top Status Bar Simulation on Desktop */}
      <div className="hidden md:flex items-center justify-between px-7 pt-3 pb-1 text-[11px] font-semibold text-stone-700 bg-white/90">
        <span>9:41</span>
        <div className="w-20 h-4 bg-stone-900 rounded-full mx-auto" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px]">5G</span>
          <div className="w-4 h-2 rounded-sm border border-stone-600 p-0.5">
            <div className="w-full h-full bg-stone-600 rounded-xs" />
          </div>
        </div>
      </div>

      {/* Header */}
      <Header
        onOpenPartA={() => setIsPartAOpen(true)}
        onReset={handleReset}
        remainingCount={profiles.length}
      />

      {/* Main Tab Content */}
      <div className="flex-1 relative overflow-hidden flex flex-col">
        {activeTab === 'home' && (
          <HomeView onGoToDiscover={() => setActiveTab('discover')} />
        )}

        {activeTab === 'matches' && (
          <MatchesView
            matches={matches}
            onNavigateToDiscover={() => setActiveTab('discover')}
            activeChatMatch={activeChatMatch}
            setActiveChatMatch={setActiveChatMatch}
          />
        )}

        {activeTab === 'discover' && (
          <div className="flex-1 flex flex-col justify-between p-4 relative overflow-hidden">
            {/* Card Stack Viewport */}
            <div className="relative flex-1 w-full max-w-sm mx-auto min-h-[460px]">
              {loading ? (
                <div className="h-full w-full rounded-[28px] bg-stone-100/80 animate-pulse flex flex-col items-center justify-center text-stone-400 gap-2 border border-stone-200/60">
                  <Sparkles className="w-6 h-6 animate-spin text-rose-400" />
                  <span className="text-xs font-medium">Finding people near campus...</span>
                </div>
              ) : profiles.length > 0 ? (
                <>
                  {/* Background Card (if more than 1 in deck) */}
                  {profiles.length > 1 && (
                    <BackgroundCard profile={profiles[1]} />
                  )}

                  {/* Active Foreground Card */}
                  <SwipeCard
                    key={profiles[0].id}
                    profile={profiles[0]}
                    onSwipe={handleSwipe}
                    isFront={true}
                  />
                </>
              ) : (
                /* Empty Deck State */
                <div className="h-full w-full rounded-[28px] bg-white border border-stone-200/80 p-8 flex flex-col items-center justify-center text-center shadow-subtle">
                  <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mb-4">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 font-sans">
                    All caught up!
                  </h3>
                  <p className="text-xs text-stone-500 mt-2 max-w-xs leading-relaxed font-light">
                    You have reviewed all 32 available profiles. Profiles you swiped on will never be shown again.
                  </p>

                  <div className="mt-6 flex flex-col gap-2 w-full max-w-xs">
                    <button
                      onClick={handleReset}
                      className="w-full py-3 px-4 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer shadow-sm"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Demo Deck (32 Profiles)</span>
                    </button>
                    {matches.length > 0 && (
                      <button
                        onClick={() => setActiveTab('matches')}
                        className="w-full py-2.5 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium transition active:scale-95 cursor-pointer"
                      >
                        View {matches.length} Mutual {matches.length === 1 ? 'Match' : 'Matches'}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop and Touch Controls */}
            <Controls
              onSwipe={handleSwipe}
              onReset={handleReset}
              disabled={loading || swiping}
              hasCards={profiles.length > 0}
            />
          </div>
        )}
      </div>

      {/* Bottom Tab Bar */}
      <TabBar
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          setActiveChatMatch(null);
        }}
        matchesCount={matches.length}
        feedCount={profiles.length}
      />

      {/* Match Celebration Modal */}
      <MatchModal
        match={currentMatch}
        onClose={() => setCurrentMatch(null)}
        onOpenChat={(matchedProfile) => {
          setCurrentMatch(null);
          setActiveChatMatch(matchedProfile);
          setActiveTab('matches');
        }}
      />

      {/* Part A Proposal Modal */}
      <PartAModal
        isOpen={isPartAOpen}
        onClose={() => setIsPartAOpen(false)}
      />
    </main>
  );
}
