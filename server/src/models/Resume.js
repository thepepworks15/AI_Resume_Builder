const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, default: 'Untitled Resume' },
    templateId: { type: String, required: true, default: 'modern' },
    sectionOrder: [{ type: String }],
    personalInfo: {
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      website: { type: String, default: '' },
      photoUrl: { type: String, default: null },
    },
    summary: { type: String, default: '' },
    experience: [
      {
        company: { type: String, default: '' },
        position: { type: String, default: '' },
        location: { type: String, default: '' },
        startDate: { type: String, default: '' },
        endDate: { type: String, default: '' },
        current: { type: Boolean, default: false },
        bullets: [{ type: String }],
      },
    ],
    education: [
      {
        institution: { type: String, default: '' },
        degree: { type: String, default: '' },
        field: { type: String, default: '' },
        startDate: { type: String, default: '' },
        endDate: { type: String, default: '' },
        gpa: { type: String, default: '' },
        highlights: [{ type: String }],
      },
    ],
    skills: [
      {
        category: { type: String, default: '' },
        items: [{ type: String }],
      },
    ],
    projects: [
      {
        name: { type: String, default: '' },
        description: { type: String, default: '' },
        technologies: [{ type: String }],
        url: { type: String, default: '' },
        bullets: [{ type: String }],
      },
    ],
    certifications: [
      {
        name: { type: String, default: '' },
        issuer: { type: String, default: '' },
        date: { type: String, default: '' },
        url: { type: String, default: '' },
      },
    ],
    customSections: [
      {
        title: { type: String, default: '' },
        items: [
          {
            title: { type: String, default: '' },
            subtitle: { type: String, default: '' },
            date: { type: String, default: '' },
            description: { type: String, default: '' },
            bullets: [{ type: String }],
          },
        ],
      },
    ],
    atsScore: { type: Number, default: null },
    targetJobTitle: { type: String, default: '' },
    targetIndustry: { type: String, default: '' },
    lastEditedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

resumeSchema.index({ user: 1, updatedAt: -1 });

resumeSchema.pre('save', function () {
  this.lastEditedAt = new Date();
  if (!this.sectionOrder || this.sectionOrder.length === 0) {
    this.sectionOrder = [
      'personalInfo',
      'summary',
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
    ];
  }
});

module.exports = mongoose.model('Resume', resumeSchema);
