import { rest } from 'msw';

const sampleQuests = [
  {
    id: 'quest-build',
    title: 'Ship a micro-SaaS in 7 days',
    difficulty: 'Legendary',
    rewards: '3,000 XP + Builder Sigil',
    checkpoints: ['Scope', 'MVP', 'Launch', 'Retro'],
    progress: 0,
  },
];

const sampleBattlePass = { seasonId: 's01', xp: 1200, tiers: [{ tier: 'Tier 1', reward: 'Animated avatar frames', status: 'Unlocked' }] };

const samplePods = [
  { id: 'midnight-cafe', title: 'Midnight Builders Café', listeners: 24, medium: 'Voice', vibe: 'Chill' },
];

export const handlers = [
  rest.get('/api/quests', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(sampleQuests));
  }),

  rest.post('/api/quests/:id/accept', (req, res, ctx) => {
    const { id } = req.params;
    const quest = sampleQuests.find((q) => q.id === id) || sampleQuests[0];
    return res(ctx.status(200), ctx.json({ success: true, quest }));
  }),

  rest.patch('/api/quests/:id/complete', (req, res, ctx) => {
    const { id } = req.params;
    const quest = sampleQuests.find((q) => q.id === id) || sampleQuests[0];
    return res(ctx.status(200), ctx.json({ success: true, xpAwarded: 500, totalXp: 1200 }));
  }),

  rest.get('/api/battle-pass', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(sampleBattlePass));
  }),

  rest.get('/api/pods', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(samplePods));
  }),
];
