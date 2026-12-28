const express = require('express');
const Habit = require('../model/Habit');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all habits
router.get('/', auth, async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create habit
router.post('/', auth, async (req, res) => {
  try {
    const habit = await Habit.create({ ...req.body, user: req.user.id });
    res.status(201).json(habit);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Toggle habit completion & update streak
router.patch('/:id/toggle', auth, async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, user: req.user.id });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    habit.completedToday = !habit.completedToday;
    habit.streak = habit.completedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1);
    habit.lastCompleted = habit.completedToday ? new Date() : habit.lastCompleted;

    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete habit
router.delete('/:id', auth, async (req, res) => {
  try {
    await Habit.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Habit deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;