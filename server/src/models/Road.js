import mongoose from 'mongoose';

const roadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    status: { type: String, enum: ['open', 'caution', 'closed'], default: 'open', index: true },
    lastUpdated: { type: Date, default: Date.now },
    weather: { type: String, default: '' },
    reason: { type: String, default: '' },
    estimatedReopening: { type: Date, default: null },
    alternativeRoute: { type: String, default: '' },
    region: { type: String, default: 'Gilgit-Baltistan' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

roadSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    return ret;
  },
});

export default mongoose.model('Road', roadSchema);
