const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

// Get all transactions for a user
router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).populate('account', ['name']);
    res.json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Create a transaction
router.post('/', auth, async (req, res) => {
  const { account, type, amount, description, date } = req.body;

  try {
    const newTransaction = new Transaction({
      user: req.user.id,
      account,
      type,
      amount,
      description,
      date,
    });

    const transaction = await newTransaction.save();

    // Update account balance
    const accountToUpdate = await Account.findById(account);
    if (type === 'income') {
      accountToUpdate.balance += amount;
    } else {
      accountToUpdate.balance -= amount;
    }
    await accountToUpdate.save();

    res.json(transaction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;