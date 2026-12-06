const mongoose = require('mongoose');

// reviews коллекциясы: бағалау және кері байланыс
const reviewSchema = new mongoose.Schema(
  {
    request: { type: mongoose.Schema.Types.ObjectId, ref: 'Request', required: true, unique: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    specialist: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, maxlength: 500, default: '' },
  },
  { timestamps: true }
);

// Пікір сақталғаннан кейін маманның орташа рейтингін aggregation арқылы қайта есептейміз
reviewSchema.statics.recalcRating = async function (specialistId) {
  const [res] = await this.aggregate([
    { $match: { specialist: specialistId } },
    { $group: { _id: '$specialist', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  await mongoose.model('User').updateOne(
    { _id: specialistId },
    {
      'specialistInfo.ratingAvg': res ? Math.round(res.avg * 10) / 10 : 0,
      'specialistInfo.ratingCount': res ? res.count : 0,
    }
  );
};

reviewSchema.post('save', function () {
  return this.constructor.recalcRating(this.specialist);
});

module.exports = mongoose.model('Review', reviewSchema);
