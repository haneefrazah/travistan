import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    guideSlug: { type: String, required: true, index: true },
    guideName: { type: String, trim: true, required: true },
    type: { type: String, enum: ['whatsapp', 'call', 'custom'], default: 'whatsapp' },
  },
  { timestamps: true }
);

leadSchema.index({ createdAt: -1 });

leadSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    return ret;
  },
});

export default mongoose.model('Lead', leadSchema);