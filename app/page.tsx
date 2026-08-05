'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Heart, Sparkles, Compass, ArrowRight, KeyRound, Users } from 'lucide-react';
import { store } from '@/lib/store';

export default function LandingPage() {
  const [joinCode, setJoinCode] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleQuickCreate = () => {
    const saved = store.getSavedUserProfile();
    if (!saved || !saved.name) {
      // If fresh user, take them to onboarding first to create persona
      router.push('/auth');
      return;
    }
    const room = store.createRoom(saved.name, saved.avatarUrl, saved.intent || 'deep');
    router.push(`/room/${room.code}`);
  };

  const handleQuickJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim()) {
      setError('Please enter a room code');
      return;
    }
    const clean = joinCode.trim().toUpperCase();
    const saved = store.getSavedUserProfile();
    const room = store.getRoom(clean) || store.joinRoom(clean, saved?.name, saved?.avatarUrl);
    if (room) {
      router.push(`/room/${clean}`);
    } else {
      setError('Room not found. Create a new room to begin.');
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col pt-20 pb-24 md:pb-12">
      <Navbar />

      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-8 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6 max-w-3xl mx-auto pt-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-primary font-label text-xs tracking-wider uppercase font-semibold border border-outline-variant/30"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connection Built on Intention</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-headline text-5xl sm:text-6xl md:text-7xl text-on-surface leading-[1.1] font-medium"
          >
            Step into a softer, deeper world together.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mx-auto"
          >
            SoulSync evaluates your responses based on underlying semantic meaning rather than exact wording—generating poetic AI insights and compatibility scores that honor your unique resonance.
          </motion.p>

          {/* Quick Room Action Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto"
          >
            <button
              onClick={handleQuickCreate}
              className="w-full sm:w-auto px-8 py-4 bg-primary text-on-primary rounded-xl font-label font-medium tracking-wide hover:bg-on-primary-fixed-variant transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-3 cursor-pointer"
            >
              <Users className="w-5 h-5" />
              <span>Create Private Room</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/auth"
              className="w-full sm:w-auto px-8 py-4 bg-surface-container-low text-on-surface border border-outline-variant/60 rounded-xl font-label font-medium tracking-wide hover:bg-surface-container-high transition-all flex items-center justify-center gap-2"
            >
              <span>Set Your Persona & Intent</span>
            </Link>
          </motion.div>

          {/* Join Code Input Form */}
          <motion.form
            onSubmit={handleQuickJoin}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-2 max-w-sm mx-auto flex flex-col gap-2"
          >
            <div className="flex gap-2">
              <div className="relative flex-grow">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" />
                <input
                  type="text"
                  placeholder="Enter code (e.g. SYNC42)"
                  value={joinCode}
                  onChange={e => {
                    setJoinCode(e.target.value);
                    setError('');
                  }}
                  className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface text-sm uppercase placeholder:text-outline font-mono pl-10 pr-4 py-3 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 bg-surface-container text-on-surface hover:bg-surface-container-high font-label text-sm font-medium rounded-lg border border-outline-variant/60 transition-colors cursor-pointer"
              >
                Join
              </button>
            </div>
            {error && <p className="text-xs text-error text-center">{error}</p>}
          </motion.form>
        </section>

        {/* Experience Intents Showcase */}
        <section className="space-y-8 pt-8">
          <div className="text-center max-w-lg mx-auto">
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface mb-2">Curated Game Modes</h2>
            <p className="font-body text-sm text-on-surface-variant">Choose the energy you wish to cultivate with your partner.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Deeper Connection */}
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-8 card-shadow space-y-4 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-full bg-primary-container/30 text-primary flex items-center justify-center">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <h3 className="font-headline text-2xl text-on-surface">Deeper Connection</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Explore vulnerability, core life values, and unspoken reflections through non-rushed editorial questions.
              </p>
              <span className="inline-block font-label text-xs text-primary font-semibold">10 Rounds • Deep Intimacy</span>
            </div>

            {/* Card 2: Playful Fun */}
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-8 card-shadow space-y-4 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-full bg-tertiary-container/30 text-tertiary flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-2xl text-on-surface">Playful Fun</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Lighthearted adventures, quirky habits, and spontaneous daydreams to spark laughter and warm energy.
              </p>
              <span className="inline-block font-label text-xs text-tertiary font-semibold">10 Rounds • High Energy</span>
            </div>

            {/* Card 3: Open Canvas */}
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-8 card-shadow space-y-4 hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-2xl text-on-surface">Open Canvas</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                No expectations or pressure. Let your responses unfold softly in an open-ended dialogue space.
              </p>
              <span className="inline-block font-label text-xs text-secondary font-semibold">10 Rounds • Gentle Pacing</span>
            </div>
          </div>
        </section>

        {/* AI & Realtime Features Grid */}
        <section className="paper-texture rounded-2xl p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface mb-3">How SoulSync Works</h2>
            <p className="font-body text-on-surface-variant text-base">
              A private 2-player sanctuary designed for depth, safety, and authentic alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="font-label text-xs uppercase tracking-widest text-primary font-semibold">01. Private Sync</div>
              <h4 className="font-headline text-xl text-on-surface">Synchronized Answers</h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Answers are kept completely secret until both players respond, preventing bias or performative answers.
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-label text-xs uppercase tracking-widest text-primary font-semibold">02. Semantic LLM</div>
              <h4 className="font-headline text-xl text-on-surface">Meaning over Wording</h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Our AI engine looks past surface syntax to evaluate your shared spirit, values, and complementary traits.
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-label text-xs uppercase tracking-widest text-primary font-semibold">03. Chronicles</div>
              <h4 className="font-headline text-xl text-on-surface">Polaroid Memories</h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Save complete session histories, unlocked milestones, and relationship summaries for future reflection.
              </p>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
