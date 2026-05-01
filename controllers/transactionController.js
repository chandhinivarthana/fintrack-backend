const Transaction = require('../models/Transaction');

exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addTransaction = async (req, res) => {
  const { title, amount, type, category, date, description, isRecurring, tags, paymentMode } = req.body;
  try {
    const transaction = await Transaction.create({
      user: req.user.id, title, amount, type, category,
      date: date || new Date(),
      description: description || '',
      isRecurring: isRecurring || false,
      tags: tags || [],
      paymentMode: paymentMode || 'cash',
    });
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTransaction = async (req, res) => {
  try {
    const t = await Transaction.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });
    if (t.user.toString() !== req.user.id)
      return res.status(401).json({ message: 'Not authorized' });
    const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTransaction = async (req, res) => {
  try {
    const t = await Transaction.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });
    if (t.user.toString() !== req.user.id)
      return res.status(401).json({ message: 'Not authorized' });
    await t.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};