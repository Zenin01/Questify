const BattlePass = require('../models/BattlePass');

exports.get = async (req, res) => {
  try {
    let bp = await BattlePass.findOne();
    if (!bp) {
      bp = new BattlePass({ seasonId: 's01', xp: 0, tiers: [] });
      await bp.save();
    }
    return res.json(bp);
  } catch (err) {
    console.error('DB error in battlePass.get', err.message || err);
    return res.json({ seasonId: 's01', xp: 0, tiers: [] });
  }
};

exports.addXP = async (req, res) => {
  const { xp } = req.body;
  let bp = await BattlePass.findOne();
  if (!bp) {
    bp = new BattlePass({ seasonId: 's01', xp: xp || 0, tiers: [] });
  } else {
    bp.xp += xp || 0;
  }
  await bp.save();
  res.json(bp);
};
