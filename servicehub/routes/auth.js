const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const Service = require('../models/Service');
const { auth } = require('../middleware/auth');

function setToken(res, user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 3600 * 1000 });
}

function publicUser(u) {
  const o = u.toObject();
  delete o.password;
  return o;
}

// POST /api/auth/register — тіркелу
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, password, password2, role, city, services, experienceYears, about } = req.body;
    if (!password || password.length < 6) return res.status(400).json({ error: 'Құпиясөз кемінде 6 таңба' });
    if (password !== password2) return res.status(400).json({ error: 'Құпиясөздер сәйкес емес' });
    if (!['client', 'specialist'].includes(role)) return res.status(400).json({ error: 'Рөлді таңдаңыз' });
    if (await User.exists({ email: String(email).toLowerCase() }))
      return res.status(409).json({ error: 'Бұл email тіркелген' });

    const data = {
      fullName,
      email,
      phone: String(phone || '').replace(/[\s()-]/g, ''),
      city,
      role,
      password: await bcrypt.hash(password, 10),
    };

    if (role === 'specialist') {
      const ids = (Array.isArray(services) ? services : [services]).filter((id) => mongoose.isValidObjectId(id));
      const found = await Service.countDocuments({ _id: { $in: ids } });
      if (!ids.length || found !== ids.length)
        return res.status(400).json({ error: 'Кемінде бір қызмет түрін таңдаңыз' });
      data.specialistInfo = { services: ids, experienceYears: Number(experienceYears) || 0, about };
    }

    const user = await User.create(data);
    setToken(res, user);
    res.status(201).json({ user: publicUser(user) });
  } catch (e) {
    if (e.name === 'ValidationError')
      return res.status(400).json({ error: Object.values(e.errors).map((x) => x.message).join('; ') });
    console.error(e);
    res.status(500).json({ error: 'Сервер қатесі' });
  }
});

// POST /api/auth/login — кіру
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password || '', user.password)))
    return res.status(400).json({ error: 'Email немесе құпиясөз қате' });
  setToken(res, user);
  res.json({ user: publicUser(user) });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ ok: true });
});

// GET /api/auth/me — ағымдағы пайдаланушы
router.get('/me', auth, async (req, res) => {
  await req.user.populate('specialistInfo.services', 'name icon');
  res.json({ user: publicUser(req.user) });
});

module.exports = router;
