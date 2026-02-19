const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    previewImage: { type: String, default: '' },
    category: { type: String, enum: ['free', 'premium'], default: 'free' },
    features: [{ type: String }],
    defaultColors: {
      primary: { type: String, default: '#2563eb' },
      secondary: { type: String, default: '#1e293b' },
      accent: { type: String, default: '#7c3aed' },
    },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Template', templateSchema);
