const router = require('express').Router();
const Request = require('../models/Request');
const User = require('../models/User');
const Review = require('../models/Review');

// GET /api/stats — MongoDB aggregation pipeline мысалдары
router.get('/', async (req, res) => {
  const [byStatus, byService, topSpecialists, users, latestReviews] = await Promise.all([
    // 1) Өтінімдер статус бойынша
    Request.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    // 2) Ең сұранысқа ие қызметтер ($lookup = JOIN)
    Request.aggregate([
      { $group: { _id: '$service', count: { $sum: 1 } } },
      { $lookup: { from: 'services', localField: '_id', foreignField: '_id', as: 'service' } },
      { $unwind: '$service' },
      { $project: { _id: 0, name: '$service.name', icon: '$service.icon', count: 1 } },
      { $sort: { count: -1 } },
    ]),
    // 3) Үздік мамандар
    User.find({ role: 'specialist', 'specialistInfo.ratingCount': { $gt: 0 } })
      .select('fullName specialistInfo.ratingAvg specialistInfo.ratingCount')
      .sort({ 'specialistInfo.ratingAvg': -1, 'specialistInfo.ratingCount': -1 })
      .limit(5),
    // 4) Пайдаланушылар рөл бойынша
    User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]),
    // 5) Соңғы пікірлер
    Review.find().sort({ createdAt: -1 }).limit(5).populate('client', 'fullName').populate('specialist', 'fullName'),
  ]);
  res.json({ byStatus, byService, topSpecialists, users, latestReviews });
});

module.exports = router;
