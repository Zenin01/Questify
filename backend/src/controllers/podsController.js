const Pod = require('../models/Pod');

exports.list = async (req, res) => {
  try {
    const p = await Pod.find().sort({ createdAt: -1 }).lean();
    return res.json(p);
  } catch (err) {
    console.error('DB error in pods.list', err.message || err);
    return res.json([
      { id: 'midnight-cafe', title: 'Midnight Builders Café', listeners: 24, medium: 'Voice', vibe: 'Chill' },
    ]);
  }
};

exports.create = async (req, res) => {
  const { title, medium, vibe } = req.body;
  const pod = new Pod({ title, medium, vibe, listeners: 0 });
  await pod.save();
  res.json(pod);
};
