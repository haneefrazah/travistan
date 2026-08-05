import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    guideId: { type: String, ref: 'Guide', index: true, required: true },
    author: { type: String, default: 'Anonymous' },
    rating: { type: Number, min: 1, max: 5, required: true },
    text: { type: String, default: '' },
    approved: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

reviewSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    return ret;
  },
});

export default mongoose.model('Review', reviewSchema);
