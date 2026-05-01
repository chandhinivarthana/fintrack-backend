const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:       { type: String, required: true },
  amount:      { type: Number, required: true },
  type:        { type: String, enum: ['income', 'expense'], required: true },
  category:    { type: String, required: true },
  date:        { type: Date, default: Date.now },
  description: { type: String, default: '' },
  isRecurring: { type: Boolean, default: false },
  tags:        [{ type: String }],
  paymentMode: { type: String, enum: ['cash','card','upi','netbanking','other'], default: 'cash' },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);