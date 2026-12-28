const express = require('express');
const Transaction = require('../model/Transaction');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all transactions for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const items = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add transaction
router.post('/', auth, async (req, res) => {
  try {
    const item = await Transaction.create({ ...req.body, user: req.user.id });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;