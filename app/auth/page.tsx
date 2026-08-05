'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, Sparkles, Compass, KeyRound, CheckCircle, UserCheck } from 'lucide-react';

export default function AuthPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [intent, setIntent] = useState<'deep' | 'playful' | 'open'>('deep');
  const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250');

  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
  ];

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleComplete = () => {
    // Save profile settings to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'soulsync_profile',
        JSON.stringify({
          name: name || 'Soul Traveler',
          email: email || 'traveler@soulsync.app',
          avatarUrl: avatar,
          intent,
        })
      );
    }
    window.location.href = '/';
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex antialiased">
      {/* Left Visual Panel (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-container-low overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200')`,
          }}
        />
        <div className="absolute inset-0 bg-surface/30 z-10 backdrop-blur-[2px]"></div>

        <div className="relative z-20 flex flex-col justify-between p-16 h-full w-full">
          <div>
            <h1 className="font-headline italic text-4xl text-on-surface font-normal">SoulSync</h1>
          </div>

          <div className="max-w-md space-y-4">
            <p className="font-headline text-4xl md:text-5xl text-on-surface leading-tight font-medium">
              A space for meaningful connections, built on intention.
            </p>
            <p className="font-body text-on-surface-variant text-lg leading-relaxed">
              Step into a softer world. We believe that the best relationships begin with clarity, quiet presence, and gentle curiosity.
            </p>
          </div>
        </div>
      </div>

      {/* Right Interactive Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative">
        {step === 2 && (
          <button
            onClick={() => setStep(1)}
            className="absolute top-8 left-8 flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        )}

        <div className="w-full max-w-[420px] relative">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step-login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full space-y-8"
              >
                <div className="text-center lg:text-left space-y-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high text-primary">
                    <KeyRound className="w-6 h-6" />
                  </span>
                  <h2 className="font-headline text-4xl lg:text-5xl text-on-surface tracking-tight font-medium">
                    Welcome home.
                  </h2>
                  <p className="font-body text-on-surface-variant">Enter your details to softly settle in.</p>
                </div>

                {/* Avatar Picker */}
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Choose Persona Avatar</label>
                  <div className="flex gap-3">
                    {avatars.map((imgUrl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setAvatar(imgUrl)}
                        className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                          avatar === imgUrl ? 'border-primary ring-2 ring-primary/30 scale-105' : 'border-outline-variant/60 hover:border-outline'
                        }`}
                      >
                        <img src={imgUrl} alt="Avatar" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleContinue} className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-label text-sm text-on-surface-variant pl-1" htmlFor="name">
                      Your display name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Enter your display name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 outline-none font-body shadow-xs transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-label text-sm text-on-surface-variant pl-1" htmlFor="email">
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 outline-none font-body shadow-xs transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center pl-1 pr-1">
                      <label className="font-label text-sm text-on-surface-variant" htmlFor="password">
                        Password
                      </label>
                    </div>
                    <input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 outline-none font-body shadow-xs transition-all"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full bg-primary text-on-primary rounded-xl px-6 py-4 font-label font-medium tracking-wide hover:bg-on-primary-fixed-variant transition-colors shadow-sm active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Continue journey</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="step-intent"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full space-y-8"
              >
                <div className="text-center lg:text-left space-y-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container">
                    <UserCheck className="w-6 h-6" />
                  </span>
                  <h2 className="font-headline text-4xl text-on-surface tracking-tight font-medium">
                    Set your intent.
                  </h2>
                  <p className="font-body text-on-surface-variant">What kind of energy are you calling in right now?</p>
                </div>

                <div className="space-y-4">
                  {/* Option 1 */}
                  <label
                    onClick={() => setIntent('deep')}
                    className={`group relative flex flex-col cursor-pointer bg-surface-container-lowest border rounded-2xl p-5 transition-all shadow-xs ${
                      intent === 'deep' ? 'border-primary ring-2 ring-primary/20 bg-surface-bright' : 'border-outline-variant hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-container/30 text-primary flex items-center justify-center">
                        <Heart className="w-5 h-5 fill-current" />
                      </div>
                      <div className="flex-grow">
                        <span className="font-headline text-xl text-on-surface block mb-1 font-medium">Deeper Connection</span>
                        <span className="font-body text-sm text-on-surface-variant">Seeking profound conversations and quiet, meaningful moments.</span>
                      </div>
                      {intent === 'deep' && <CheckCircle className="w-5 h-5 text-primary" />}
                    </div>
                  </label>

                  {/* Option 2 */}
                  <label
                    onClick={() => setIntent('playful')}
                    className={`group relative flex flex-col cursor-pointer bg-surface-container-lowest border rounded-2xl p-5 transition-all shadow-xs ${
                      intent === 'playful' ? 'border-primary ring-2 ring-primary/20 bg-surface-bright' : 'border-outline-variant hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-tertiary-container/30 text-tertiary flex items-center justify-center">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="flex-grow">
                        <span className="font-headline text-xl text-on-surface block mb-1 font-medium">Playful Fun</span>
                        <span className="font-body text-sm text-on-surface-variant">Looking for lighthearted adventures and spontaneous joy.</span>
                      </div>
                      {intent === 'playful' && <CheckCircle className="w-5 h-5 text-primary" />}
                    </div>
                  </label>

                  {/* Option 3 */}
                  <label
                    onClick={() => setIntent('open')}
                    className={`group relative flex flex-col cursor-pointer bg-surface-container-lowest border rounded-2xl p-5 transition-all shadow-xs ${
                      intent === 'open' ? 'border-primary ring-2 ring-primary/20 bg-surface-bright' : 'border-outline-variant hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-container/50 text-on-secondary-container flex items-center justify-center">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div className="flex-grow">
                        <span className="font-headline text-xl text-on-surface block mb-1 font-medium">Open Canvas</span>
                        <span className="font-body text-sm text-on-surface-variant">No pressure. Letting things unfold naturally and softly.</span>
                      </div>
                      {intent === 'open' && <CheckCircle className="w-5 h-5 text-primary" />}
                    </div>
                  </label>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleComplete}
                    className="w-full bg-primary text-on-primary rounded-xl px-6 py-4 font-label font-medium tracking-wide hover:bg-on-primary-fixed-variant transition-colors shadow-sm active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Complete Profile</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
