'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, MessageSquare, BookOpen, User } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Discover', href: '/', icon: Heart },
    { label: 'Rooms', href: '/room/SYNC88', icon: MessageSquare },
    { label: 'History', href: '/history', icon: BookOpen },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-low/90 backdrop-blur-md border-t border-outline-variant/30 md:hidden">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

        if (isActive) {
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1.5 active:scale-95 transition-transform duration-200"
            >
              <Icon className="w-4 h-4 fill-current" />
              <span className="font-label text-[10px] tracking-wide mt-0.5 font-semibold">
                {item.label}
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-all rounded-lg p-2 group w-16"
          >
            <Icon className="w-5 h-5 group-active:scale-90 duration-200" />
            <span className="font-label text-[10px] tracking-wide mt-1">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
