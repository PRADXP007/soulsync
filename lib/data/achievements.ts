import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    key: 'deep_listeners',
    title: 'Deep Listeners',
    description: 'Completed a 5-round deep dive session with over 80% semantic alignment.',
    icon: 'hearing',
    unlocked: true,
    unlockedAt: '2026-08-05',
  },
  {
    id: 'ach-2',
    key: 'vulnerability_anchor',
    title: 'Vulnerability Anchor',
    description: 'Shared an honest memory in a level-5 depth question.',
    icon: 'water_drop',
    unlocked: true,
    unlockedAt: '2026-08-05',
  },
  {
    id: 'ach-3',
    key: 'harmonic_echo',
    title: 'Harmonic Echo',
    description: 'Achieved 90%+ similarity match on core life values.',
    icon: 'auto_awesome',
    unlocked: false,
  },
  {
    id: 'ach-4',
    key: 'spontaneous_spark',
    title: 'Spontaneous Spark',
    description: 'Completed a Playful Fun deck session under 20 minutes.',
    icon: 'celebration',
    unlocked: false,
  },
  {
    id: 'ach-5',
    key: 'tapestry_master',
    title: 'Tapestry Master',
    description: 'Wove 3 complete relationship chronicles into your history gallery.',
    icon: 'auto_stories',
    unlocked: true,
    unlockedAt: '2026-08-01',
  },
];
