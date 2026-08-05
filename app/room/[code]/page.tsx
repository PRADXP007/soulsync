'use client';

import { use, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Copy, Check, Users, Sparkles, Heart, Compass, Play } from 'lucide-react';
import { store } from '@/lib/store';
import { RoomState, IntentType } from '@/lib/types';

export default function RoomLobbyPage({ params }: { params: Promise<{ code: string }> }) {
  const resolvedParams = use(params);
  const code = resolvedParams.code.toUpperCase();

  const [room, setRoom] = useState<RoomState | null>(null);
  const [copied, setCopied] = useState(false);
  const [guestName, setGuestName] = useState('Julian');

  useEffect(() => {
    // Initial fetch or auto-create if needed
    let existingRoom = store.getRoom(code);
    if (!existingRoom) {
      const saved = store.getSavedUserProfile();
      existingRoom = store.createRoom(saved?.name || 'Traveler 1', saved?.avatarUrl);
    }
    setRoom(existingRoom);

    // Subscribe to realtime room updates
    const unsubscribe = store.subscribeRoom(code, updatedRoom => {
      setRoom({ ...updatedRoom });
    });

    return () => unsubscribe();
  }, [code]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddDemoPartner = () => {
    store.joinRoom(code, guestName || 'Julian', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250');
  };

  const handleGameModeChange = (mode: IntentType) => {
    store.updateGameMode(code, mode);
  };

  const handleStartGame = () => {
    window.location.href = `/game/${code}`;
  };

  if (!room) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-on-surface-variant font-body text-sm animate-pulse">Entering Sanctuary...</div>
      </div>
    );
  }

  const isFull = room.players.length >= 2;

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col pt-20 pb-24">
      <Navbar showBack title="Lobby" />

      <main className="flex-grow max-w-3xl mx-auto w-full px-6 py-8 space-y-10">
        {/* Header Title */}
        <div className="text-center space-y-3">
          <p className="font-label text-xs uppercase tracking-widest text-primary font-semibold">Sanctuary Room</p>
          <h1 className="font-headline text-4xl sm:text-5xl text-on-surface font-medium">Player Synchronizer</h1>
          <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto">
            Share your unique room code below with your partner to begin your synchronous journey.
          </p>
        </div>

        {/* Room Code Banner */}
        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-label text-xs text-on-surface-variant uppercase tracking-wider block mb-1">Room Access Code</span>
            <span className="font-mono text-3xl font-bold tracking-wider text-primary">{code}</span>
          </div>

          <button
            onClick={handleCopyCode}
            className="w-full sm:w-auto px-6 py-3 bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors rounded-xl font-label text-sm font-medium flex items-center justify-center gap-2 border border-outline-variant/40 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-primary" />}
            <span>{copied ? 'Code Copied' : 'Copy Invitation Link'}</span>
          </button>
        </div>

        {/* Real-time Players Presence Cards */}
        <div className="space-y-4">
          <h2 className="font-headline text-2xl text-on-surface">Connected Travelers</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Player 1 (Host) */}
            <div className="bg-surface-container-lowest border border-primary/40 rounded-2xl p-5 flex items-center gap-4 shadow-xs relative">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary">
                <img src={room.players[0]?.avatarUrl} alt="Host" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-headline text-xl text-on-surface font-medium">{room.players[0]?.name || 'Traveler 1'}</span>
                  <span className="px-2 py-0.5 rounded-full bg-primary-container/40 text-primary font-label text-[10px] uppercase font-semibold">Host</span>
                </div>
                <span className="font-body text-xs text-on-surface-variant">Connected & Ready</span>
              </div>
            </div>

            {/* Player 2 (Guest / Realtime join) */}
            {room.players.length > 1 ? (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-surface-container-lowest border border-primary/40 rounded-2xl p-5 flex items-center gap-4 shadow-xs"
              >
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary">
                  <img src={room.players[1]?.avatarUrl} alt="Guest" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline text-xl text-on-surface font-medium">{room.players[1]?.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-[10px] uppercase font-semibold">Partner</span>
                  </div>
                  <span className="font-body text-xs text-on-surface-variant">Connected & Ready</span>
                </div>
              </motion.div>
            ) : (
              <div className="bg-surface-container-low border border-dashed border-outline-variant/80 rounded-2xl p-5 flex flex-col items-center justify-center text-center space-y-2">
                <Users className="w-6 h-6 text-outline animate-pulse" />
                <span className="font-body text-xs text-on-surface-variant font-medium">Waiting for partner to join...</span>
                <button
                  onClick={handleAddDemoPartner}
                  className="text-xs text-primary font-label hover:underline cursor-pointer"
                >
                  + Simulate Second Player Join
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Deck / Mode Selection */}
        <div className="space-y-4 pt-2">
          <h2 className="font-headline text-2xl text-on-surface">Select Deck</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleGameModeChange('deep')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                room.gameMode === 'deep' ? 'border-primary bg-surface-bright ring-2 ring-primary/20' : 'border-outline-variant bg-surface-container-lowest hover:border-primary/50'
              }`}
            >
              <Heart className="w-5 h-5 text-primary mb-2 fill-current" />
              <div className="font-headline text-lg text-on-surface font-medium">Deeper Connection</div>
              <div className="font-body text-xs text-on-surface-variant mt-1">Deep reflections & core values.</div>
            </button>

            <button
              type="button"
              onClick={() => handleGameModeChange('playful')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                room.gameMode === 'playful' ? 'border-primary bg-surface-bright ring-2 ring-primary/20' : 'border-outline-variant bg-surface-container-lowest hover:border-primary/50'
              }`}
            >
              <Sparkles className="w-5 h-5 text-tertiary mb-2" />
              <div className="font-headline text-lg text-on-surface font-medium">Playful Fun</div>
              <div className="font-body text-xs text-on-surface-variant mt-1">Lighthearted & spontaneous.</div>
            </button>

            <button
              type="button"
              onClick={() => handleGameModeChange('open')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                room.gameMode === 'open' ? 'border-primary bg-surface-bright ring-2 ring-primary/20' : 'border-outline-variant bg-surface-container-lowest hover:border-primary/50'
              }`}
            >
              <Compass className="w-5 h-5 text-secondary mb-2" />
              <div className="font-headline text-lg text-on-surface font-medium">Open Canvas</div>
              <div className="font-body text-xs text-on-surface-variant mt-1">Gentle open dialogue.</div>
            </button>
          </div>
        </div>

        {/* Start Game Action */}
        <div className="pt-4">
          <button
            onClick={handleStartGame}
            disabled={!isFull}
            className={`w-full py-4 rounded-xl font-label font-medium tracking-wide flex items-center justify-center gap-3 transition-all shadow-md ${
              isFull
                ? 'bg-primary text-on-primary hover:bg-on-primary-fixed-variant cursor-pointer'
                : 'bg-surface-container-high text-outline cursor-not-allowed'
            }`}
          >
            <Play className="w-5 h-5 fill-current" />
            <span>{isFull ? 'Begin Synchronous Session' : 'Waiting for both players...'}</span>
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
