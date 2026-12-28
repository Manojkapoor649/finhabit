const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true }, // e.g. "Save ₹200 daily", "Log expenses"
  frequency: { type: String, enum: ['daily', 'weekly', 'monthly'], default: 'daily' },
  streak: { type: Number, default: 0 },
  completedToday: { type: Boolean, default: false },
  lastCompleted: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Habit', habitSchema);