const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const QuestSchema = new Schema({
  title: { type: String, required: true },
  difficulty: { type: String, default: 'common' },
  rewards: { type: String },
  checkpoints: [{ type: String }],
  progress: { type: Number, default: 0 },
  acceptedAt: Date,
  completedAt: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quest', QuestSchema);
