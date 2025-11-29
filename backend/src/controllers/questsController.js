const Quest = require('../models/Quest');

exports.getAll = async (req, res) => {
  try {
    const q = await Quest.find().sort({ createdAt: -1 }).lean();
    return res.json(q);
  } catch (err) {
    console.error('DB error in getAll quests', err.message || err);
    // Fallback sample data when DB is unavailable
    return res.json([
      {
        id: 'quest-build',
        title: 'Ship a micro-SaaS in 7 days',
        difficulty: 'Legendary',
        rewards: '3,000 XP + Builder Sigil',
        checkpoints: ['Scope','MVP','Launch','Retro'],
        progress: 0,
      },
    ]);
  }
};

exports.create = async (req, res) => {
  const { title, difficulty, rewards, checkpoints } = req.body;
  const quest = new Quest({ title, difficulty, rewards, checkpoints });
  await quest.save();
  res.json(quest);
};

exports.accept = async (req, res) => {
  try {
    const id = req.params.id;
    const q = await Quest.findById(id);
    if (!q) return res.status(404).json({ error: 'Not found' });
    q.acceptedAt = new Date();
    await q.save();
    return res.json({ success: true, quest: q });
  } catch (err) {
    console.error('DB error in accept quest', err.message || err);
    return res.status(500).json({ error: 'DB unavailable' });
  }
};

exports.complete = async (req, res) => {
  try {
    const id = req.params.id;
    const q = await Quest.findById(id);
    if (!q) return res.status(404).json({ error: 'Not found' });
    q.completedAt = new Date();
    q.progress = 100;
    await q.save();
    // award XP logic would be handled elsewhere (battle-pass update)
    return res.json({ success: true, quest: q });
  } catch (err) {
    console.error('DB error in complete quest', err.message || err);
    return res.status(500).json({ error: 'DB unavailable' });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const id = req.params.id;
    const { progress } = req.body;
    const q = await Quest.findById(id);
    if (!q) return res.status(404).json({ error: 'Not found' });
    q.progress = progress;
    await q.save();
    return res.json({ success: true, quest: q });
  } catch (err) {
    console.error('DB error in updateProgress', err.message || err);
    return res.status(500).json({ error: 'DB unavailable' });
  }
};
