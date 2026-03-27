const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema({
  amount: { type: Number, required: true },
  type: { type: String, required: true, enum: ['income', 'expense'] },
  description: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Transaction', transactionSchema);
