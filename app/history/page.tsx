'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { Quote, Clock, TrendingUp, Ear, Droplets, Sparkles, BookOpen } from 'lucide-react';
import { INITIAL_ACHIEVEMENTS } from '@/lib/data/achievements';

export default function HistoryPage() {
  const polaroids = [
    {
      title: 'Autumn Echoes',
      date: 'OCT 12, 2026',
      rotate: '-rotate-2',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Foundations',
      date: 'SEP 04, 2026',
      rotate: 'rotate-2 translate-y-3',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Quiet Growth',
      date: 'AUG 22, 2026',
      rotate: '-rotate-1',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'The Bleed',
      date: 'JUL 15, 2026',
      rotate: 'rotate-1 translate-y-2',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col pt-20 pb-28">
      <Navbar showBack title="Chronicles" />

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-16 mt-4">
        {/* End of Game Summary */}
        <section className="space-y-10">
          <header className="text-center space-y-3 max-w-2xl mx-auto">
            <p className="font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold">
              Session Concluded
            </p>
            <h1 className="font-headline text-5xl md:text-6xl text-primary leading-tight font-medium">
              The Tapestry Woven
            </h1>
            <p className="font-body text-base md:text-lg text-on-surface-variant max-w-lg mx-auto">
              A reflection on the depths explored and the connections forged in your latest synchrony.
            </p>
          </header>

          {/* Highlights Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Highlight Card 1 (Span 2) */}
            <div className="md:col-span-2 bg-surface-container-lowest p-8 sm:p-10 rounded-2xl shadow-soft-warm border border-outline-variant/60 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <Quote className="w-16 h-16 text-tertiary/15 absolute top-4 right-4 pointer-events-none" />
              <p className="font-label text-xs text-on-surface-variant tracking-wider mb-4 uppercase font-semibold">
                Shared Revelation
              </p>
              <p className="font-headline text-2xl sm:text-3xl text-on-surface leading-snug relative z-10 font-medium">
                "We realized our silence wasn't empty, but a sacred space we were finally building together."
              </p>
            </div>

            {/* Highlight Card 2 */}
            <div className="bg-surface-container-low p-8 rounded-2xl shadow-soft-warm border border-outline-variant/30 flex flex-col justify-between space-y-6">
              <div>
                <Clock className="w-6 h-6 text-primary mb-2" />
                <p className="font-label text-xs text-on-surface-variant tracking-wider uppercase mb-1 font-semibold">
                  Session Duration
                </p>
                <p className="font-headline text-4xl text-on-surface font-medium">
                  45<span className="text-xl text-on-surface-variant font-body italic ml-1">min</span>
                </p>
              </div>

              <div>
                <TrendingUp className="w-6 h-6 text-primary mb-2" />
                <p className="font-label text-xs text-on-surface-variant tracking-wider uppercase mb-1 font-semibold">
                  Resonance Peak
                </p>
                <p className="font-body text-xs text-on-surface-variant leading-normal">
                  Question #4 sparked your highest emotional & semantic synchrony (86%).
                </p>
              </div>
            </div>
          </div>

          {/* Milestones Unlocked */}
          <div className="space-y-6 pt-4">
            <h2 className="font-headline text-3xl text-on-surface border-b border-outline-variant/30 pb-3 font-medium">
              Milestones Unlocked
            </h2>
            <div className="flex flex-wrap gap-4">
              {INITIAL_ACHIEVEMENTS.map(ach => (
                <div
                  key={ach.id}
                  className={`flex items-center gap-3 px-5 py-3 rounded-full border shadow-xs transition-all ${
                    ach.unlocked
                      ? 'bg-surface-bright border-primary/30 text-on-surface'
                      : 'bg-surface-container-low border-outline-variant/40 text-outline opacity-60'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      ach.unlocked ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-outline'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-body text-sm font-medium block leading-tight">{ach.title}</span>
                    <span className="font-label text-[10px] text-on-surface-variant">{ach.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History Gallery (Polaroids) */}
        <section className="space-y-8 pt-10 border-t border-outline-variant/40">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline text-4xl text-on-surface font-medium">Chronicles Gallery</h2>
              <p className="font-body text-sm text-on-surface-variant mt-1">Your nostalgic library of past synchronies.</p>
            </div>
            <span className="font-label text-xs uppercase tracking-widest text-primary font-semibold">
              4 Memories Saved
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-2">
            {polaroids.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={`bg-surface-container-lowest p-3.5 pb-8 rounded-sm shadow-md border border-outline-variant/40 cursor-pointer transform ${item.rotate}`}
              >
                <div className="aspect-square w-full overflow-hidden bg-surface-container-high mb-4 rounded-xs border border-outline-variant/20">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <p className="font-headline text-xl text-center text-on-surface font-medium">{item.title}</p>
                <p className="font-label text-[10px] text-center text-on-surface-variant mt-1 uppercase tracking-widest font-semibold">
                  {item.date}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
