const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TierSchema = new Schema({ tier: String, reward: String, status: String });

const BattlePassSchema = new Schema({
  seasonId: String,
  xp: { type: Number, default: 0 },
  tiers: [TierSchema],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BattlePass', BattlePassSchema);
