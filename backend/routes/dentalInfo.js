// backend/routes/dentalInfo.js
const express = require('express');
const router = express.Router();
const DentalInfo = require('../models/DentalInfo');

// Get all dental information
router.get('/', async (req, res) => {
  try {
    const info = await DentalInfo.find();
    res.json(info);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get info by category
router.get('/category/:category', async (req, res) => {
  try {
    const info = await DentalInfo.find({ category: req.params.category });
    res.json(info);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Search dental information
router.get('/search/:query', async (req, res) => {
  try {
    const info = await DentalInfo.find({
      $or: [
        { title: { $regex: req.params.query, $options: 'i' } },
        { content: { $regex: req.params.query, $options: 'i' } },
        { tags: { $in: [new RegExp(req.params.query, 'i')] } }
      ]
    });
    res.json(info);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Create dental info (admin only)
router.post('/', async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;
    
    const dentalInfo = new DentalInfo({
      title,
      content,
      category,
      tags
    });

    await dentalInfo.save();
    res.json(dentalInfo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;