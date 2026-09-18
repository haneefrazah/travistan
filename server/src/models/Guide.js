import mongoose from 'mongoose';

const guideSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    type: { type: String, enum: ['guide', 'agency', 'rental'], default: 'guide', index: true },
    photoUrl: { type: String, default: '' },
    location: { type: String, default: '' },
    languages: { type: [String], default: [] },
    experienceYears: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    specialization: { type: String, default: '' },
    pricePerConsultation: { type: Number, default: 0 },
    bio: { type: String, default: '' },
    services: { type: [String], default: [] },
    availability: { type: String, default: '' },
    gallery: { type: [String], default: [] },
    phone: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    buttons: {
      type: [
        {
          label: { type: String, default: '' },
          type: { type: String, enum: ['whatsapp', 'call', 'custom'], default: 'whatsapp' },
          message: { type: String, default: '' },
          href: { type: String, default: '' },
          icon: { type: String, default: 'whatsapp' },
          color: { type: String, default: 'whatsapp' },
          enabled: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
    order: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
    verificationStatus: { type: String, enum: ['verified', 'pending'], default: 'pending' },
    verificationItems: { type: [String], enum: ['cnic', 'license', 'other'], default: [] },
  },
  { timestamps: true }
);

guideSchema.index({ location: 1 });
guideSchema.index({ languages: 1 });

guideSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    return ret;
  },
});

export default mongoose.model('Guide', guideSchema);
