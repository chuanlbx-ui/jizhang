const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Account = require('../models/Account');

// Get all accounts for a user
router.get('/', auth, async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.user.id });
    res.json(accounts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Create an account
router.post('/', auth, async (req, res) => {
  const { name, balance } = req.body;

  try {
    const newAccount = new Account({
      user: req.user.id,
      name,
      balance,
    });

    const account = await newAccount.save();
    res.json(account);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Update an account
router.put('/:id', auth, async (req, res) => {
  const { name, balance } = req.body;

  try {
    let account = await Account.findById(req.params.id);
    if (!account) {
      return res.status(404).json({ msg: 'Account not found' });
    }

    // Make sure user owns the account
    if (account.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    account = await Account.findByIdAndUpdate(
      req.params.id,
      { $set: { name, balance } },
      { new: true }
    );

    res.json(account);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Delete an account
router.delete('/:id', auth, async (req, res) => {
  try {
    let account = await Account.findById(req.params.id);
    if (!account) {
      return res.status(404).json({ msg: 'Account not found' });
    }

    // Make sure user owns the account
    if (account.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Account.findByIdAndRemove(req.params.id);

    res.json({ msg: 'Account removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;