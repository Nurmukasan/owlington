const router = require('express').Router();
const Service = require('../models/Service');
const User = require('../models/User');

// GET /api/services — барлық қызмет түрлері
router.get('/', async (req, res) => {
  res.json(await Service.find().sort('name'));
});

// GET /api/services/specialists?service=<id> — мамандар (рейтинг бойынша)
router.get('/specialists', async (req, res) => {
  const filter = { role: 'specialist' };
  if (req.query.service) filter['specialistInfo.services'] = req.query.service;
  const list = await User.find(filter)
    .select('fullName city specialistInfo')
    .populate('specialistInfo.services', 'name icon')
    .sort({ 'specialistInfo.ratingAvg': -1 })
    .limit(50);
  res.json(list);
});

module.exports = router;
