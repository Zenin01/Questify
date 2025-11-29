const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PodSchema = new Schema({
  title: String,
  medium: String,
  vibe: String,
  listeners: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pod', PodSchema);
