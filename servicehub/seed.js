// Бастапқы деректер: қызмет түрлері + демо пайдаланушылар. Іске қосу: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Service = require('./models/Service');
const User = require('./models/User');
const Request = require('./models/Request');
const Review = require('./models/Review');

const services = [
  { name: 'Сантехник', icon: '🚰', description: 'Құбыр, кран, унитаз жөндеу', basePrice: 5000 },
  { name: 'Электрик', icon: '💡', description: 'Розетка, сымдар, жарықтандыру', basePrice: 5000 },
  { name: 'Тазалау', icon: '🧹', description: 'Пәтер мен кеңсені жинау', basePrice: 10000 },
  { name: 'Компьютер жөндеу', icon: '💻', description: 'ОЖ орнату, вирус тазалау, жөндеу', basePrice: 7000 },
  { name: 'Жиһаз құрастыру', icon: '🪑', description: 'Шкаф, кереует, үстел құрастыру', basePrice: 6000 },
  { name: 'Тұрмыстық техника', icon: '🧺', description: 'Кір жуғыш, тоңазытқыш жөндеу', basePrice: 8000 },
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/servicehub');
  await Promise.all([Service.deleteMany(), User.deleteMany(), Request.deleteMany(), Review.deleteMany()]);
  const s = await Service.insertMany(services);
  const password = await bcrypt.hash('123456', 10);

  const client = await User.create({
    fullName: 'Демо Клиент', email: 'client@demo.kz', phone: '+77011234567', password, role: 'client',
  });
  const spec = await User.create({
    fullName: 'Демо Маман', email: 'master@demo.kz', phone: '+77017654321', password, role: 'specialist',
    specialistInfo: { services: [s[0]._id, s[1]._id], experienceYears: 5, about: 'Сантехника және электр жұмыстары' },
  });

  const r = await Request.create({
    client: client._id, specialist: spec._id, service: s[0]._id, title: 'Ас үйдегі кран ағып тұр',
    address: 'Алматы, Абай даңғылы 10', status: 'done',
    history: [{ status: 'new', by: client._id }, { status: 'accepted', by: spec._id },
      { status: 'in_progress', by: spec._id }, { status: 'done', by: spec._id }],
    reviewed: true,
  });
  await Review.create({ request: r._id, client: client._id, specialist: spec._id, rating: 5, comment: 'Тез әрі сапалы!' });
  await Request.create({
    client: client._id, service: s[1]._id, title: 'Розетка жұмыс істемейді',
    address: 'Алматы, Сәтбаев 22', history: [{ status: 'new', by: client._id }],
  });

  console.log('✅ Seed дайын. Демо: client@demo.kz / master@demo.kz, құпиясөз 123456');
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
