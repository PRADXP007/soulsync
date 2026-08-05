'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, User } from 'lucide-react';

interface NavbarProps {
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
}

export default function Navbar({ showBack, onBack, title }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('soulsync_profile');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.avatarUrl) setAvatar(parsed.avatarUrl);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 transition-all">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {showBack ? (
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-sm p-1.5 rounded-full hover:bg-surface-container-low cursor-pointer"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-on-surface-variant group-hover:text-primary" />
            <span className="hidden sm:inline font-medium">Back</span>
          </button>
        ) : (
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-low text-primary">
            <Sparkles className="w-5 h-5" />
          </div>
        )}

        <Link href="/" className="font-headline text-2xl md:text-3xl italic text-primary hover:opacity-90 transition-opacity">
          SoulSync
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/60 hover:border-primary transition-colors shadow-xs bg-surface-container-high flex items-center justify-center text-primary"
          >
            {avatar ? (
              <img src={avatar} alt="User Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-5 h-5" />
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
