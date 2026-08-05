'use client';

import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import MeterCircle from '@/components/MeterCircle';
import PaperCard from '@/components/PaperCard';
import { ArrowRight, Sparkles, MessageCircle, MessageSquareQuote, CheckCircle } from 'lucide-react';
import { store } from '@/lib/store';
import { RoundResult, RoomState } from '@/lib/types';
import confetti from 'canvas-confetti';

export default function RevealPage({ params }: { params: Promise<{ code: string; round: string }> }) {
  const resolvedParams = use(params);
  const code = resolvedParams.code.toUpperCase();
  const roundNum = parseInt(resolvedParams.round, 10) || 1;

  const [result, setResult] = useState<RoundResult | null>(null);
  const [room, setRoom] = useState<RoomState | null>(null);

  useEffect(() => {
    const existingRoom = store.getRoom(code);
    setRoom(existingRoom);

    const roundRes = store.getRoundResult(code, roundNum);
    if (roundRes) {
      setResult(roundRes);
    } else {
      // Fallback result if directly accessing route
      setResult({
        id: 'res-demo',
        roomId: `room-${code.toLowerCase()}`,
        questionId: 'q-deep-1',
        roundNumber: roundNum,
        similarityScore: 86,
        keyAlignment: 'Long-term vision for community building and creative pursuits.',
        growthArea: 'Navigating spontaneous decisions vs. planned itineraries.',
        aiExplanation:
          'You both share a striking appreciation for quiet mornings and intentional living. While your approaches to problem-solving differ slightly—you favoring structure, Julian favoring adaptability—this dynamic creates a beautiful, complementary balance rather than friction.',
        answers: {
          hostAnswer:
            'I often think about a quiet autumn morning in a small café where time seemed to completely pause, and we did not have to say a single word to feel understood.',
          guestAnswer:
            'I remember sitting on the balcony watching the sunrise in total silence. It felt like the world was holding its breath just for us.',
          hostName: 'Player 1',
          guestName: 'Player 2',
        },
        createdAt: new Date().toISOString(),
      });
    }

    // Trigger subtle celebratory confetti
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#c2652a', '#e08850', '#8c3c3c'],
    });
  }, [code, roundNum]);

  const handleNextTurn = () => {
    if (!room) {
      window.location.href = `/history`;
      return;
    }
    if (roundNum >= room.totalQuestions) {
      window.location.href = `/history`;
    } else {
      store.advanceRound(code);
      window.location.href = `/game/${code}`;
    }
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-on-surface-variant font-body text-sm animate-pulse">Calculating Compatibility...</div>
      </div>
    );
  }

  const isLastRound = room ? roundNum >= room.totalQuestions : false;

  return (
    <div className="bg-background min-h-screen flex flex-col pt-20 pb-24 selection:bg-primary-container selection:text-on-primary-container">
      <Navbar showBack onBack={() => (window.location.href = `/game/${code}`)} />

      <main className="flex-grow flex flex-col items-center px-6 max-w-3xl mx-auto w-full pt-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <p className="font-label text-xs uppercase tracking-widest text-primary font-semibold mb-2">
            Connection Established • Round {roundNum}
          </p>
          <h1 className="font-headline text-4xl sm:text-5xl text-on-surface mb-3 leading-tight font-medium">
            A Deep Resonance
          </h1>
          <p className="font-body text-on-surface-variant text-sm md:text-base max-w-md mx-auto">
            Our semantic analysis reveals a profound alignment in your core values and emotional rhythms.
          </p>
        </motion.div>

        {/* Compatibility Meter Circle */}
        <div className="mb-12 flex justify-center w-full">
          <MeterCircle score={result.similarityScore} />
        </div>

        {/* Paper Textured AI Insight Card */}
        <PaperCard
          explanation={result.aiExplanation}
          keyAlignment={result.keyAlignment}
          growthArea={result.growthArea}
        />

        {/* Side-by-Side Answers Reveal Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full space-y-4 my-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <MessageSquareQuote className="w-5 h-5 text-primary" />
            <h3 className="font-headline text-2xl text-on-surface font-medium">Synchronized Responses</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Host Answer */}
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-5 card-shadow space-y-2">
              <span className="font-label text-xs uppercase tracking-wider text-primary font-semibold block">
                {result.answers.hostName}'s Reflection
              </span>
              <p className="font-body text-sm text-on-surface leading-relaxed italic">
                "{result.answers.hostAnswer}"
              </p>
            </div>

            {/* Guest Answer */}
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-5 card-shadow space-y-2">
              <span className="font-label text-xs uppercase tracking-wider text-tertiary font-semibold block">
                {result.answers.guestName}'s Reflection
              </span>
              <p className="font-body text-sm text-on-surface leading-relaxed italic">
                "{result.answers.guestAnswer}"
              </p>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 w-full justify-center"
        >
          <button
            onClick={handleNextTurn}
            className="px-8 py-4 bg-primary text-on-primary rounded-xl font-label text-sm tracking-wide hover:bg-on-primary-fixed-variant transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer font-medium"
          >
            <span>{isLastRound ? 'View Relationship Tapestry' : 'Continue to Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            href="/history"
            className="px-8 py-4 bg-surface-container-low border border-outline-variant/60 text-on-surface rounded-xl font-label text-sm tracking-wide hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2 font-medium"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span>View All Chronicles</span>
          </Link>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
