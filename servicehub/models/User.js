const mongoose = require('mongoose');

// users коллекциясы: клиенттер мен мамандар бір коллекцияда, role өрісімен ажыратылады
const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: [true, 'Аты-жөні міндетті'], trim: true, minlength: 3 },
    email: {
      type: String,
      required: [true, 'Email міндетті'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email дұрыс емес'],
    },
    phone: {
      type: String,
      required: [true, 'Телефон міндетті'],
      match: [/^\+?7\d{10}$/, 'Телефон +7XXXXXXXXXX форматында болуы керек'],
    },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['client', 'specialist', 'admin'], default: 'client' },
    city: { type: String, trim: true, default: 'Алматы' },
    // Тек мамандарға арналған ендірілген (embedded) құжат
    specialistInfo: {
      services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
      experienceYears: { type: Number, min: 0, max: 60 },
      about: { type: String, maxlength: 500 },
      ratingAvg: { type: Number, default: 0 },
      ratingCount: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
