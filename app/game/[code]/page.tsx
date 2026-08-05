'use client';

import { use, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, MoreHorizontal, RefreshCw, ArrowRight, Heart, Edit3, Lock, CheckCircle2, User } from 'lucide-react';
import { store } from '@/lib/store';
import { getQuestionsByMode } from '@/lib/data/questions';
import { RoomState, Question } from '@/lib/types';

export default function GamePage({ params }: { params: Promise<{ code: string }> }) {
  const resolvedParams = use(params);
  const code = resolvedParams.code.toUpperCase();

  const [room, setRoom] = useState<RoomState | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [notes, setNotes] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(false);

  useEffect(() => {
    let existingRoom = store.getRoom(code);
    if (!existingRoom) {
      const saved = store.getSavedUserProfile();
      existingRoom = store.createRoom(saved?.name || 'Player 1', saved?.avatarUrl);
      store.joinRoom(code, 'Partner', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250');
    }
    setRoom(existingRoom);

    const questions = getQuestionsByMode(existingRoom.gameMode);
    const qIndex = existingRoom.currentQuestionIndex % questions.length;
    setCurrentQuestion(questions[qIndex]);

    const unsubscribe = store.subscribeRoom(code, updatedRoom => {
      setRoom({ ...updatedRoom });
      const updatedQs = getQuestionsByMode(updatedRoom.gameMode);
      const newQIndex = updatedRoom.currentQuestionIndex % updatedQs.length;
      setCurrentQuestion(updatedQs[newQIndex]);
    });

    return () => unsubscribe();
  }, [code]);

  const handleSwapQuestion = () => {
    if (!room) return;
    const questions = getQuestionsByMode(room.gameMode);
    const nextIdx = (room.currentQuestionIndex + 1) % questions.length;
    setCurrentQuestion(questions[nextIdx]);
    setAnswerText('');
    setHasSubmitted(false);
  };

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerText.trim() || !room || !currentQuestion) return;

    setHasSubmitted(true);
    setIsAnalyzing(true);

    // Submit user 1 answer
    await store.submitAnswer(code, room.players[0]?.id || 'user-host', room.players[0]?.name || 'Elena', answerText);

    // Simulate second player answer if needed so reveal is instant
    setTimeout(async () => {
      const partnerAnswerText =
        room.gameMode === 'playful'
          ? "I'd pack a bag and head straight to a secluded coastal cottage where we can watch the sunset and listen to the waves without looking at a phone."
          : "I often think about a quiet autumn morning in a small café where time seemed to completely pause, and we didn't have to say a single word to feel understood.";

      const { result } = await store.submitAnswer(code, room.players[1]?.id || 'user-guest', room.players[1]?.name || 'Julian', partnerAnswerText);

      setIsAnalyzing(false);
      if (result) {
        window.location.href = `/game/${code}/reveal/${room.currentQuestionIndex + 1}`;
      }
    }, 1200);
  };

  if (!room || !currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-on-surface-variant font-body text-sm animate-pulse">Loading Question Card...</div>
      </div>
    );
  }

  const roundNum = room.currentQuestionIndex + 1;
  const progressPercent = (roundNum / room.totalQuestions) * 100;

  return (
    <div className="antialiased min-h-screen flex flex-col relative overflow-hidden wood-texture bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container">
      {/* Background Ambient Warm Glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-surface-container-high/40 blur-[100px]" />
      </div>

      {/* Top Navigation */}
      <header className="w-full flex justify-between items-center px-6 py-6 z-10 max-w-5xl mx-auto">
        <button
          onClick={() => (window.location.href = `/room/${code}`)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface-variant focus:outline-none cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="font-label text-xs tracking-widest text-on-surface-variant uppercase font-semibold">
          {currentQuestion.category} Deep Dive
        </div>

        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors text-on-surface-variant focus:outline-none">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </header>

      {/* Progress Bar */}
      <div className="w-full max-w-md mx-auto px-8 z-10 flex flex-col gap-2 mt-2">
        <div className="flex justify-between items-center font-label text-xs text-on-surface-variant font-medium">
          <span>Question {roundNum} of {room.totalQuestions}</span>
          <span>{currentQuestion.category}</span>
        </div>
        <div className="w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Main Content Card Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 w-full max-w-3xl mx-auto z-10">
        {/* Turn Indicator */}
        <div className="mb-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <span className="font-label text-sm font-medium tracking-wide text-primary">
            {hasSubmitted ? 'Waiting for partner answer...' : 'Your Turn'}
          </span>
        </div>

        {/* The Question Card */}
        <motion.div
          key={currentQuestion.id}
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full bg-surface-container-lowest rounded-2xl p-8 sm:p-12 md:p-14 card-shadow border border-outline-variant/40 flex flex-col items-center text-center relative group"
        >
          {/* Decorative quotes */}
          <span className="font-headline text-5xl text-surface-container-high absolute top-6 left-6 select-none opacity-60">“</span>
          <span className="font-headline text-5xl text-surface-container-high absolute bottom-6 right-6 select-none opacity-60">”</span>

          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl leading-tight text-on-surface mb-6 font-medium max-w-xl">
            {currentQuestion.text}
          </h2>

          {currentQuestion.subtitle && (
            <p className="font-body text-on-surface-variant text-sm md:text-base max-w-md mx-auto leading-relaxed mb-8">
              {currentQuestion.subtitle}
            </p>
          )}

          {/* Secret Answer Input Box */}
          <form onSubmit={handleSubmitAnswer} className="w-full space-y-4 pt-2">
            <div className="relative w-full">
              <textarea
                rows={4}
                disabled={hasSubmitted}
                value={answerText}
                onChange={e => setAnswerText(e.target.value)}
                placeholder="Write your honest reflection... (Your answer remains secret until both respond)"
                className="w-full bg-surface-container-low/60 border border-outline-variant text-on-surface placeholder:text-outline/80 rounded-xl p-4 text-sm font-body focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none shadow-xs disabled:opacity-75"
              />
              <div className="absolute bottom-3 right-3 text-xs text-outline font-label flex items-center gap-1">
                <Lock className="w-3 h-3 text-primary" />
                <span>Private & Encrypted</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center pt-2">
              <button
                type="button"
                onClick={handleSwapQuestion}
                disabled={hasSubmitted}
                className="px-6 py-3 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label text-sm font-medium border border-outline-variant/50 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4 text-secondary" />
                <span>Swap Question</span>
              </button>

              <button
                type="submit"
                disabled={hasSubmitted || !answerText.trim()}
                className="px-8 py-3 rounded-xl bg-primary text-on-primary hover:bg-on-primary-fixed-variant transition-colors font-label text-sm font-medium shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                      <RefreshCw className="w-4 h-4" />
                    </motion.div>
                    <span>Computing Semantic Insight...</span>
                  </>
                ) : hasSubmitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-on-primary" />
                    <span>Answer Locked</span>
                  </>
                ) : (
                  <>
                    <span>Submit & Reveal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Bottom Controls */}
        <div className="w-full p-6 flex justify-center gap-6 text-on-surface-variant mt-2">
          <button
            aria-label="Favorite this question"
            onClick={() => setFavorite(!favorite)}
            className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
              favorite ? 'bg-primary-container text-primary' : 'hover:bg-surface-container'
            }`}
          >
            <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
          </button>

          <button
            aria-label="Add note"
            onClick={() => setShowNoteModal(!showNoteModal)}
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors cursor-pointer"
          >
            <Edit3 className="w-5 h-5" />
          </button>
        </div>

        {/* Notes Modal */}
        {showNoteModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 w-full max-w-md space-y-4 card-shadow">
              <h3 className="font-headline text-2xl text-on-surface">Private Reflection Note</h3>
              <textarea
                rows={3}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Jot down a quick personal memory or thought..."
                className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm font-body outline-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowNoteModal(false)}
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg font-label text-xs font-medium cursor-pointer"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
