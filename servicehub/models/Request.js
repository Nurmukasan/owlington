const mongoose = require('mongoose');

const STATUSES = ['new', 'accepted', 'in_progress', 'done', 'cancelled'];

// requests коллекциясы: клиенттің өтінімі және статус тарихы
const requestSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialist: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    title: { type: String, required: [true, 'Тақырып міндетті'], trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    address: { type: String, required: [true, 'Мекенжай міндетті'], trim: true },
    preferredDate: { type: Date },
    status: { type: String, enum: STATUSES, default: 'new' },
    // Статус тарихы — ендірілген массив
    history: [
      {
        status: { type: String, enum: STATUSES },
        by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        at: { type: Date, default: Date.now },
        note: String,
      },
    ],
    reviewed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

requestSchema.index({ status: 1, service: 1 });
requestSchema.index({ client: 1, createdAt: -1 });

module.exports = mongoose.model('Request', requestSchema);
module.exports.STATUSES = STATUSES;
