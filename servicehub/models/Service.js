const mongoose = require('mongoose');

// services коллекциясы: қызмет түрлері (сантехник, электрик, ...)
const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    icon: { type: String, default: '🛠️' },
    description: { type: String, default: '' },
    basePrice: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
