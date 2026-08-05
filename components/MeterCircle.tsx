'use client';

import { motion } from 'framer-motion';
import { Heart, Clock } from 'lucide-react';

interface MeterCircleProps {
  score: number; // 0 to 100
}

export default function MeterCircle({ score }: MeterCircleProps) {
  const radius = 100;
  const circumference = 2 * Math.PI * radius; // 628
  const offset = circumference - (circumference * score) / 100;

  return (
    <div className="relative w-[240px] h-[240px] flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 240 240">
        {/* Background track circle */}
        <circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="#ece6dc"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Animated progress circle */}
        <motion.circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="#c2652a"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
        />
      </svg>

      {/* Center text score display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          className="font-headline text-6xl text-primary leading-none mb-1"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {score}
          <span className="text-3xl font-normal">%</span>
        </motion.span>
        <span className="font-label text-xs tracking-widest text-on-surface-variant uppercase font-medium">
          COMPATIBILITY
        </span>
      </div>

      {/* Floating Tag Chips */}
      <motion.div
        className="absolute top-4 -right-4 bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/40 shadow-xs flex items-center gap-1.5 text-xs font-label text-on-surface"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Heart className="w-3.5 h-3.5 text-tertiary fill-tertiary" />
        <span>Values</span>
      </motion.div>

      <motion.div
        className="absolute bottom-8 -left-6 bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/40 shadow-xs flex items-center gap-1.5 text-xs font-label text-on-surface"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        <Clock className="w-3.5 h-3.5 text-primary" />
        <span>Pacing</span>
      </motion.div>
    </div>
  );
}
