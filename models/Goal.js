const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
  user:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:        { type: String, required: true },
  targetAmount: { type: Number, required: true },
  savedAmount:  { type: Number, default: 0 },
  deadline:     { type: Date },
  icon:         { type: String, default: '🎯' },
  completed:    { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Goal', GoalSchema);