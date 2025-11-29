const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { seededQuests, seededBattlePass, seededPods } = require('./data');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let quests = seededQuests.map((q) => ({ ...q }));
let battlePass = { ...seededBattlePass };
let pods = seededPods.map((p) => ({ ...p }));

function xpForDifficulty(d) {
  if (!d) return 50;
  const low = d.toLowerCase();
  if (low === 'legendary') return 1000;
  if (low === 'rare') return 400;
  if (low === 'uncommon') return 150;
  return 50;
}

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/api/quests', (req, res) => {
  res.json(quests);
});

app.post('/api/quests/:id/accept', (req, res) => {
  const id = req.params.id;
  const q = quests.find((x) => x.id === id);
  if (!q) return res.status(404).json({ error: 'Quest not found' });
  // mark accepted timestamp (in-memory only)
  q.acceptedAt = new Date().toISOString();
  return res.json({ success: true, quest: q });
});

app.patch('/api/quests/:id/complete', (req, res) => {
  const id = req.params.id;
  const q = quests.find((x) => x.id === id);
  if (!q) return res.status(404).json({ error: 'Quest not found' });
  const xp = xpForDifficulty(q.difficulty);
  battlePass.xp = (battlePass.xp || 0) + xp;
  q.completedAt = new Date().toISOString();
  q.progress = 100;
  return res.json({ success: true, xpAwarded: xp, totalXp: battlePass.xp });
});

app.get('/api/battle-pass', (req, res) => res.json(battlePass));
app.get('/api/pods', (req, res) => res.json(pods));

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`Mock API running on http://localhost:${PORT}`));
