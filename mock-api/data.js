const seededQuests = [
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

const seededBattlePass = {
  seasonId: 's01',
  tiers: [
    { tier: 'Tier 1', reward: 'Animated avatar frames', status: 'Unlocked' },
    { tier: 'Tier 2', reward: 'Emoji pack', status: 'Locked' },
    { tier: 'Tier 3', reward: 'Spotlight slot', status: 'Locked' },
  ],
  xp: 1200,
};

const seededPods = [
  { id: 'midnight-cafe', title: 'Midnight Builders Café', listeners: 24, medium: 'Voice', vibe: 'Chill' },
  { id: 'edge-demoday', title: 'Edge Launch Demo Day', listeners: 112, medium: 'Video', vibe: 'High energy' },
  { id: 'faculty-lounge', title: 'Faculty Lounge', listeners: 11, medium: 'Audio', vibe: 'Research' },
];

module.exports = { seededQuests, seededBattlePass, seededPods };
