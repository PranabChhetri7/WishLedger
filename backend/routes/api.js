const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Wish = require('../models/Wish');

// TRANSACTIONS
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/transactions', async (req, res) => {
  try {
    const { amount, type, description } = req.body;
    const newTx = new Transaction({ amount, type, description });
    await newTx.save();
    res.status(201).json(newTx);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// WISHES
router.get('/wishes', async (req, res) => {
  try {
    const wishes = await Wish.find().sort({ priority: -1, createdAt: -1 });
    res.json(wishes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/wishes', async (req, res) => {
  try {
    const { title, cost, category, priority, link } = req.body;
    const newWish = new Wish({ title, cost, category, priority, link });
    await newWish.save();
    res.status(201).json(newWish);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/wishes/:id', async (req, res) => {
  try {
    const wish = await Wish.findByIdAndDelete(req.params.id);
    if (!wish) return res.status(404).json({ error: 'Wish not found' });
    res.json({ message: 'Wish deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/wishes/:id/fulfill', async (req, res) => {
  try {
    const wish = await Wish.findById(req.params.id);
    if (!wish) return res.status(404).json({ error: 'Wish not found' });
    if (wish.status === 'bought') return res.status(400).json({ error: 'Already bought' });

    wish.status = 'bought';
    await wish.save();

    // Create an expense transaction
    const newTx = new Transaction({
      amount: wish.cost,
      type: 'expense',
      description: `Bought wish: ${wish.title}`
    });
    await newTx.save();

    res.json({ wish, transaction: newTx });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DASHBOARD
router.get('/dashboard', async (req, res) => {
  try {
    const transactions = await Transaction.find();
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    });
    
    const available_balance = income - expense;

    const pendingWishes = await Wish.find({ status: 'pending' });
    const vault = await Wish.find({ status: 'bought' }).sort({ createdAt: -1 });
    
    const affordable = pendingWishes.filter(w => w.cost <= available_balance);
    const waitFor = pendingWishes.filter(w => w.cost > available_balance);
    
    affordable.sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.cost - b.cost;
    });
    
    const buyFirst = affordable.length > 0 ? [affordable[0]] : [];
    
    res.json({
      balance: available_balance,
      totalIncome: income,
      totalExpense: expense,
      canAfford: affordable,
      buyFirst: buyFirst,
      waitFor: waitFor,
      vault: vault
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
