'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { User, Heart, Sparkles, Compass, Award, CheckCircle, RotateCcw } from 'lucide-react';
import { INITIAL_ACHIEVEMENTS } from '@/lib/data/achievements';
import { IntentType } from '@/lib/types';

export default function ProfilePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [intent, setIntent] = useState<IntentType>('deep');
  const [savedMsg, setSavedMsg] = useState('');

  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('soulsync_profile');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.name) setName(parsed.name);
          if (parsed.email) setEmail(parsed.email);
          if (parsed.avatarUrl) setAvatar(parsed.avatarUrl);
          if (parsed.intent) setIntent(parsed.intent);
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'soulsync_profile',
        JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          avatarUrl: avatar,
          intent,
        })
      );
    }
    setSavedMsg('Profile preferences saved!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handleClear = () => {
    setName('');
    setEmail('');
    setAvatar(null);
    setIntent('deep');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('soulsync_profile');
      localStorage.removeItem('soulsync_rooms_data');
      localStorage.removeItem('soulsync_results_data');
    }
    setSavedMsg('All fields cleared and reset!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col pt-20 pb-28">
      <Navbar showBack title="Profile" />

      <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-8 space-y-12">
        {/* Profile Header Card */}
        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-8 card-shadow flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-primary shadow-xs bg-surface-container-high flex items-center justify-center text-primary">
            {avatar ? (
              <img src={avatar} alt={name || 'New User'} className="w-full h-full object-cover" />
            ) : (
              <User className="w-10 h-10" />
            )}
          </div>

          <div className="space-y-2 text-center sm:text-left flex-grow">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h1 className="font-headline text-3xl font-medium text-on-surface">
                {name.trim() || 'New Traveler'}
              </h1>
              <span className="px-3 py-1 rounded-full bg-primary-container/40 text-primary font-label text-xs uppercase tracking-wider font-semibold w-fit mx-auto sm:mx-0">
                {intent === 'deep' ? 'Deeper Connection' : intent === 'playful' ? 'Playful Fun' : 'Open Canvas'}
              </span>
            </div>
            <p className="font-body text-sm text-on-surface-variant">
              {email.trim() || 'No email set — enter your details below'}
            </p>
          </div>
        </div>

        {/* Profile Settings Form */}
        <form onSubmit={handleSave} className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-8 card-shadow space-y-6">
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
            <h2 className="font-headline text-2xl text-on-surface font-medium">
              Persona & Identity
            </h2>
            <button
              type="button"
              onClick={handleClear}
              className="text-xs text-on-surface-variant hover:text-error flex items-center gap-1 font-label cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All Boxes</span>
            </button>
          </div>

          <div className="space-y-2">
            <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Avatar Selection</label>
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
                  <img src={imgUrl} alt="Avatar option" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Display Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant text-on-surface rounded-xl p-3 text-sm font-body outline-none focus:border-primary placeholder:text-outline"
              />
            </div>

            <div className="space-y-1">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant text-on-surface rounded-xl p-3 text-sm font-body outline-none focus:border-primary placeholder:text-outline"
              />
            </div>
          </div>

          {/* Active Intent Selector */}
          <div className="space-y-3 pt-2">
            <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Default Intent Deck</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setIntent('deep')}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  intent === 'deep' ? 'border-primary bg-surface-bright ring-2 ring-primary/20' : 'border-outline-variant bg-surface-container-low'
                }`}
              >
                <Heart className="w-5 h-5 text-primary mb-1 fill-current" />
                <div className="font-headline text-base font-medium">Deeper Connection</div>
              </button>

              <button
                type="button"
                onClick={() => setIntent('playful')}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  intent === 'playful' ? 'border-primary bg-surface-bright ring-2 ring-primary/20' : 'border-outline-variant bg-surface-container-low'
                }`}
              >
                <Sparkles className="w-5 h-5 text-tertiary mb-1" />
                <div className="font-headline text-base font-medium">Playful Fun</div>
              </button>

              <button
                type="button"
                onClick={() => setIntent('open')}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  intent === 'open' ? 'border-primary bg-surface-bright ring-2 ring-primary/20' : 'border-outline-variant bg-surface-container-low'
                }`}
              >
                <Compass className="w-5 h-5 text-secondary mb-1" />
                <div className="font-headline text-base font-medium">Open Canvas</div>
              </button>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-on-primary rounded-xl font-label text-sm font-medium tracking-wide hover:bg-on-primary-fixed-variant transition-colors cursor-pointer"
            >
              Save Profile Changes
            </button>
            {savedMsg && <span className="text-xs text-primary font-label flex items-center gap-1"><CheckCircle className="w-4 h-4" />{savedMsg}</span>}
          </div>
        </form>

        {/* Achievements Showcase */}
        <div className="space-y-6">
          <h2 className="font-headline text-3xl text-on-surface border-b border-outline-variant/30 pb-3 font-medium">
            Unlocked Achievements
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INITIAL_ACHIEVEMENTS.map(ach => (
              <div
                key={ach.id}
                className={`p-5 rounded-xl border flex items-start gap-4 shadow-xs ${
                  ach.unlocked ? 'bg-surface-container-lowest border-primary/40' : 'bg-surface-container-low border-outline-variant/40 opacity-60'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${ach.unlocked ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-outline'}`}>
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-on-surface font-medium">{ach.title}</h4>
                  <p className="font-body text-xs text-on-surface-variant mt-1">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
