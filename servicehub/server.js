require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET орнатылмаған (.env файлын тексеріңіз)');
  process.exit(1);
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/stats', require('./routes/stats'));

app.use('/api', (req, res) => res.status(404).json({ error: 'Табылмады' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Сервер қатесі' });
});

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/servicehub';

mongoose
  .connect(URI)
  .then(() => {
    console.log('✅ MongoDB қосылды:', mongoose.connection.name);
    app.listen(PORT, () => console.log(`🚀 ServiceHub: http://localhost:${PORT}`));
  })
  .catch((e) => {
    console.error('❌ MongoDB-ге қосылу қатесі:', e.message);
    process.exit(1);
  });
