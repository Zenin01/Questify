require('dotenv').config();
const { connectDB } = require('../config/db');
const Quest = require('../models/Quest');
const Pod = require('../models/Pod');
const BattlePass = require('../models/BattlePass');

const quests = [
  { title: 'Ship a micro-SaaS in 7 days', difficulty: 'Legendary', rewards: '3,000 XP + Builder Sigil', checkpoints: ['Scope', 'MVP', 'Launch', 'Retro'] },
  { title: 'Mentor Power Hours', difficulty: 'Rare', rewards: 'Mentor Crest', checkpoints: ['Host AMAs', 'Review 5', 'Publish reflection'] },
  { title: 'Wellness Week Relay', difficulty: 'Uncommon', rewards: 'Care Champion badge', checkpoints: ['Mood check', 'Buddy note', 'Guided unwind'] },
];

const pods = [
  { title: 'Midnight Builders Café', medium: 'Voice', vibe: 'Chill', listeners: 24 },
  { title: 'Edge Launch Demo Day', medium: 'Video', vibe: 'High energy', listeners: 112 },
  { title: 'Faculty Lounge', medium: 'Audio', vibe: 'Research', listeners: 11 },
];

async function seed() {
  try {
    await connectDB();
    await Quest.deleteMany({});
    await Pod.deleteMany({});
    await BattlePass.deleteMany({});

    await Quest.insertMany(quests);
    await Pod.insertMany(pods);
    await BattlePass.create({ seasonId: 's01', xp: 1200, tiers: [{ tier: 'Tier 1', reward: 'Animated avatar frames', status: 'Unlocked' }] });

    console.log('Seed complete');
    process.exit(0);
  } catch (e) {
    console.error('Seed error', e);
    process.exit(1);
  }
}

seed();
