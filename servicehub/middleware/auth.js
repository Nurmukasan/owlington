const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function auth(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Жүйеге кіріңіз' });
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(id);
    if (!user) return res.status(401).json({ error: 'Пайдаланушы табылмады' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: 'Сессия аяқталды, қайта кіріңіз' });
  }
}

const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ error: 'Рұқсат жоқ' });

module.exports = { auth, requireRole };
