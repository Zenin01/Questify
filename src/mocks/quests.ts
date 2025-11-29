import { Quest } from '../store/questSlice';

export const seededQuests: Quest[] = [
  {
    id: 'quest-build',
    title: 'Ship a micro-SaaS in 7 days',
    difficulty: 'Legendary',
    rewards: '3,000 XP + Builder Sigil',
    checkpoints: ['Scope', 'MVP', 'Launch', 'Retro'],
    progress: 0,
  },
  {
    id: 'quest-mentor',
    title: 'Mentor Power Hours',
    difficulty: 'Rare',
    rewards: 'Mentor Crest',
    checkpoints: ['Host AMAs', 'Review 5', 'Publish reflection'],
    progress: 0,
  },
  {
    id: 'quest-care',
    title: 'Wellness Week Relay',
    difficulty: 'Uncommon',
    rewards: 'Care Champion badge',
    checkpoints: ['Mood check', 'Buddy note', 'Guided unwind'],
    progress: 0,
  },
];
