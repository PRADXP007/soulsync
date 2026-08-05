'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface PaperCardProps {
  explanation: string;
  keyAlignment: string;
  growthArea: string;
}

export default function PaperCard({ explanation, keyAlignment, growthArea }: PaperCardProps) {
  return (
    <motion.div
      className="w-full paper-texture rounded-xl p-8 md:p-10 relative my-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      {/* Decorative clip at top center */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-12 h-3 bg-outline-variant/50 rounded-full shadow-xs"></div>

      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-5 h-5 text-primary" />
        <h2 className="font-headline text-2xl md:text-3xl text-on-surface">The Insight</h2>
      </div>

      <div className="space-y-6">
        <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
          {explanation}
        </p>

        <div className="pt-6 border-t border-outline-variant/40 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-label text-xs uppercase tracking-widest text-primary mb-2 font-semibold">
              Key Alignment
            </h3>
            <p className="font-body text-sm text-on-surface font-medium leading-normal">
              {keyAlignment}
            </p>
          </div>

          <div>
            <h3 className="font-label text-xs uppercase tracking-widest text-tertiary mb-2 font-semibold">
              Growth Area
            </h3>
            <p className="font-body text-sm text-on-surface font-medium leading-normal">
              {growthArea}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
