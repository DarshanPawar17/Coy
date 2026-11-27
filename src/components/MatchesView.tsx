'use client';

import React, { useState } from 'react';
import { MatchRecord } from '@/types';
import { Search, Heart, MessageCircle, MapPin, GraduationCap, Send, ArrowLeft, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MatchesViewProps {
  matches: MatchRecord[];
  onNavigateToDiscover: () => void;
  activeChatMatch: MatchRecord | null;
  setActiveChatMatch: (match: MatchRecord | null) => void;
}

interface MessageItem {
  id: string;
  sender: 'user' | 'match';
  text: string;
  time: string;
}

export const MatchesView: React.FC<MatchesViewProps> = ({
  matches,
  onNavigateToDiscover,
  activeChatMatch,
  setActiveChatMatch,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [chatMessages, setChatMessages] = useState<Record<string, MessageItem[]>>({});
  const [inputText, setInputText] = useState('');

  const filteredMatches = matches.filter((m) => {
    const q = searchQuery.toLowerCase();
    return (
      m.profile.name.toLowerCase().includes(q) ||
      m.profile.college.toLowerCase().includes(q) ||
      m.profile.interests.some((i) => i.toLowerCase().includes(q))
    );
  });

  const handleSendMessage = (matchId: string) => {
    if (!inputText.trim()) return;

    const newMessage: MessageItem = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: inputText.trim(),
      time: 'Just now',
    };

    const existing = chatMessages[matchId] || [];
    setChatMessages({
      ...chatMessages,
      [matchId]: [...existing, newMessage],
    });
    setInputText('');

    // Simulate charming auto-reply after 1.2s
    setTimeout(() => {
      const match = matches.find((m) => m.id === matchId);
      const replies = [
        `Hey! I'm so glad we matched here :) How's your week at ${match?.profile.college || 'college'} going?`,
        `Hi! Loved your vibe. Are you usually free for a coffee run on campus?`,
        `Hey there! I saw you're into ${match?.profile.interests[0] || 'music'} too!`,
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];

      const autoReply: MessageItem = {
        id: `msg_${Date.now()}_reply`,
        sender: 'match',
        text: randomReply,
        time: 'Just now',
      };

      setChatMessages((prev) => ({
        ...prev,
        [matchId]: [...(prev[matchId] || []), autoReply],
      }));
    }, 1200);
  };

  // If a chat drawer is opened
  if (activeChatMatch) {
    const messages = chatMessages[activeChatMatch.id] || [];

    return (
      <div className="flex flex-col h-full bg-[#faf8f5] text-stone-900">
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
          <button
            onClick={() => setActiveChatMatch(null)}
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-stone-200">
            <img
              src={activeChatMatch.profile.photo}
              alt={activeChatMatch.profile.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-stone-900 truncate">
              {activeChatMatch.profile.name}, {activeChatMatch.profile.age}
            </h3>
            <p className="text-[11px] text-stone-500 truncate flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {activeChatMatch.profile.college}
            </p>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          <div className="text-center py-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-medium">
              <Heart className="w-3 h-3 fill-rose-500" />
              Mutual match on Coy
            </div>
            <p className="text-[11px] text-stone-400 mt-2">
              Say something friendly to break the ice!
            </p>
          </div>

          {messages.length === 0 && (
            <div className="flex flex-col gap-2 pt-2">
              <p className="text-xs text-stone-400 font-medium px-2">Quick Icebreakers:</p>
              {[
                `Coffee at campus library this week?`,
                `Your bio made me smile :)`,
                `What’s your favorite study spot near campus?`,
              ].map((starter, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInputText(starter);
                  }}
                  className="text-left text-xs px-3 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200/70 text-stone-700 transition"
                >
                  "{starter}"
                </button>
              ))}
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-rose-500 text-white rounded-br-none'
                    : 'bg-white text-stone-800 border border-stone-200/80 rounded-bl-none shadow-subtle'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-stone-400 px-1 mt-1">{msg.time}</span>
            </div>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 border-t border-stone-200/80 bg-white flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(activeChatMatch.id)}
            placeholder={`Message ${activeChatMatch.profile.name}...`}
            className="flex-1 bg-stone-100 border border-stone-200/70 rounded-full px-4 py-2.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:border-rose-500 transition"
          />
          <button
            onClick={() => handleSendMessage(activeChatMatch.id)}
            disabled={!inputText.trim()}
            className="w-9 h-9 rounded-full bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white flex items-center justify-center transition active:scale-95 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#faf8f5] text-stone-900 select-none">
      {/* Header */}
      <div className="px-6 pt-5 pb-3 bg-white/80 backdrop-blur-md border-b border-stone-200/60">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-stone-900 font-sans">
              Mutual Matches
            </h1>
            <p className="text-xs text-stone-500 mt-0.5">
              People who swiped right on you too
            </p>
          </div>
          <div className="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/60 text-rose-600 font-semibold text-xs flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-rose-500" />
            <span>{matches.length}</span>
          </div>
        </div>

        {/* Search */}
        {matches.length > 0 && (
          <div className="relative mt-3">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, college, or interests..."
              className="w-full bg-stone-100 border border-stone-200/60 rounded-xl pl-9 pr-3 py-1.5 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 shadow-subtle">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-base font-semibold text-stone-800">
              No mutual matches yet
            </h3>
            <p className="text-xs text-stone-500 max-w-xs leading-relaxed">
              When someone you like also likes you back, they will appear here. In Coy, feelings are strictly confidential until mutual!
            </p>
            <button
              onClick={onNavigateToDiscover}
              className="mt-3 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition active:scale-95 cursor-pointer shadow-sm"
            >
              Start Swiping on Discover
            </button>
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className="py-12 text-center text-stone-400 text-xs">
            No matches found for &quot;{searchQuery}&quot;
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {filteredMatches.map((m) => (
              <motion.div
                key={m.id}
                whileHover={{ y: -2 }}
                onClick={() => setActiveChatMatch(m)}
                className="group relative bg-white hover:bg-stone-50/80 p-3.5 rounded-2xl border border-stone-200/70 shadow-subtle transition flex items-center gap-3.5 cursor-pointer"
              >
                {/* Photo */}
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-stone-200">
                  <img
                    src={m.profile.photo}
                    alt={m.profile.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm text-stone-900 truncate">
                      {m.profile.name}, {m.profile.age}
                    </h4>
                    <span className="text-[10px] text-stone-400 font-medium">
                      Matched
                    </span>
                  </div>

                  <p className="text-xs text-stone-500 truncate flex items-center gap-1 mt-0.5">
                    <GraduationCap className="w-3 h-3 text-stone-400 shrink-0" />
                    <span>{m.profile.college}</span>
                  </p>

                  <p className="text-[11px] text-stone-600 line-clamp-1 italic mt-1 font-light">
                    &quot;{m.profile.bio}&quot;
                  </p>
                </div>

                <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-rose-50 text-stone-400 group-hover:text-rose-600 flex items-center justify-center shrink-0 transition">
                  <MessageCircle className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
