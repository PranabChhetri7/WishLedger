const mongoose = require('mongoose');

const wishSchema = mongoose.Schema({
  title: { type: String, required: true },
  cost: { type: Number, required: true },
  link: { type: String },
  category: { type: String, required: true, enum: ['product', 'movie', 'travel', 'other'] },
  priority: { type: Number, required: true, min: 1, max: 3 }, // 1=Low, 2=Medium, 3=High
  status: { type: String, required: true, enum: ['pending', 'bought'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Wish', wishSchema);
