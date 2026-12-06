const router = require('express').Router();
const mongoose = require('mongoose');
const Request = require('../models/Request');
const Review = require('../models/Review');
const Service = require('../models/Service');
const { auth, requireRole } = require('../middleware/auth');

router.use(auth);

const populate = (q) =>
  q
    .populate('service', 'name icon')
    .populate('client', 'fullName phone')
    .populate('specialist', 'fullName phone specialistInfo.ratingAvg');

// POST /api/requests — клиент өтінім жасайды
router.post('/', requireRole('client'), async (req, res) => {
  try {
    const { service, title, description, address, preferredDate } = req.body;
    if (!mongoose.isValidObjectId(service) || !(await Service.exists({ _id: service })))
      return res.status(400).json({ error: 'Қызмет түрін таңдаңыз' });
    const doc = await Request.create({
      client: req.user._id,
      service,
      title,
      description,
      address,
      preferredDate: preferredDate || undefined,
      history: [{ status: 'new', by: req.user._id, note: 'Өтінім құрылды' }],
    });
    res.status(201).json(doc);
  } catch (e) {
    if (e.name === 'ValidationError')
      return res.status(400).json({ error: Object.values(e.errors).map((x) => x.message).join('; ') });
    console.error(e);
    res.status(500).json({ error: 'Сервер қатесі' });
  }
});

// GET /api/requests/my — клиент: өз өтінімдері; маман: өзіне бекітілгендері
router.get('/my', async (req, res) => {
  const filter = req.user.role === 'specialist' ? { specialist: req.user._id } : { client: req.user._id };
  if (req.query.status) filter.status = req.query.status;
  res.json(await populate(Request.find(filter).sort({ createdAt: -1 })));
});

// GET /api/requests/available — маман үшін: оның қызмет түрлері бойынша жаңа өтінімдер
router.get('/available', requireRole('specialist'), async (req, res) => {
  const filter = { status: 'new', service: { $in: req.user.specialistInfo?.services || [] } };
  res.json(await populate(Request.find(filter).sort({ createdAt: -1 })));
});

// Рұқсат етілген статус ауысулары
const transitions = {
  specialist: { new: ['accepted'], accepted: ['in_progress', 'cancelled'], in_progress: ['done'] },
  client: { new: ['cancelled'], accepted: ['cancelled'] },
};

// PATCH /api/requests/:id/status — өтінім статусын өзгерту
router.patch('/:id/status', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: 'Өтінім табылмады' });
  const r = await Request.findById(req.params.id);
  if (!r) return res.status(404).json({ error: 'Өтінім табылмады' });
  const { status, note } = req.body;
  const role = req.user.role;
  const me = req.user._id;

  const allowed = transitions[role]?.[r.status] || [];
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Бұл статусқа ауысуға болмайды' });

  if (role === 'client' && !r.client.equals(me)) return res.status(403).json({ error: 'Рұқсат жоқ' });
  if (role === 'specialist') {
    if (r.status === 'new') {
      const mine = (req.user.specialistInfo?.services || []).some((s) => s.equals(r.service));
      if (!mine) return res.status(403).json({ error: 'Бұл қызмет түрі сізде жоқ' });
      r.specialist = me;
    } else if (!r.specialist?.equals(me)) {
      return res.status(403).json({ error: 'Бұл өтінім сізге бекітілмеген' });
    }
  }

  r.status = status;
  r.history.push({ status, by: me, note });
  await r.save();
  res.json(await populate(Request.findById(r._id)));
});

// POST /api/requests/:id/review — клиент орындалған жұмысты бағалайды
router.post('/:id/review', requireRole('client'), async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ error: 'Өтінім табылмады' });
  const r = await Request.findOne({ _id: req.params.id, client: req.user._id });
  if (!r) return res.status(404).json({ error: 'Өтінім табылмады' });
  if (r.status !== 'done') return res.status(400).json({ error: 'Тек орындалған өтінімді бағалауға болады' });
  if (r.reviewed) return res.status(400).json({ error: 'Бұл өтінім бағаланған' });
  const rating = Number(req.body.rating);
  if (!(rating >= 1 && rating <= 5)) return res.status(400).json({ error: 'Баға 1-ден 5-ке дейін' });

  const review = await Review.create({
    request: r._id,
    client: req.user._id,
    specialist: r.specialist,
    rating,
    comment: req.body.comment,
  });
  r.reviewed = true;
  await r.save();
  res.status(201).json(review);
});

module.exports = router;
