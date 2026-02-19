const Resume = require('../models/Resume');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

exports.getResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id })
    .select('title templateId atsScore lastEditedAt createdAt personalInfo.fullName')
    .sort({ updatedAt: -1 });

  res.json({ success: true, resumes });
});

exports.getResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) {
    throw new ApiError(404, 'Resume not found.');
  }
  res.json({ success: true, resume });
});

exports.createResume = asyncHandler(async (req, res) => {
  const resume = await Resume.create({
    user: req.user._id,
    title: req.body.title || 'Untitled Resume',
    templateId: req.body.templateId || 'modern',
    personalInfo: {
      fullName: req.user.name,
      email: req.user.email,
    },
  });

  await User.findByIdAndUpdate(req.user._id, { $inc: { resumeCount: 1 } });

  res.status(201).json({ success: true, resume });
});

exports.updateResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) {
    throw new ApiError(404, 'Resume not found.');
  }

  const allowedFields = [
    'title', 'templateId', 'sectionOrder', 'personalInfo', 'summary',
    'experience', 'education', 'skills', 'projects', 'certifications',
    'customSections', 'atsScore', 'targetJobTitle', 'targetIndustry',
  ];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      resume[field] = req.body[field];
    }
  }

  await resume.save();
  res.json({ success: true, resume });
});

exports.updateSectionOrder = asyncHandler(async (req, res) => {
  const { sectionOrder } = req.body;
  if (!Array.isArray(sectionOrder)) {
    throw new ApiError(400, 'sectionOrder must be an array.');
  }

  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { sectionOrder },
    { new: true }
  );

  if (!resume) {
    throw new ApiError(404, 'Resume not found.');
  }

  res.json({ success: true, resume });
});

exports.deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!resume) {
    throw new ApiError(404, 'Resume not found.');
  }

  await User.findByIdAndUpdate(req.user._id, { $inc: { resumeCount: -1 } });

  res.json({ success: true, message: 'Resume deleted.' });
});

exports.duplicateResume = asyncHandler(async (req, res) => {
  const original = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!original) {
    throw new ApiError(404, 'Resume not found.');
  }

  const data = original.toObject();
  delete data._id;
  delete data.createdAt;
  delete data.updatedAt;
  data.title = `${original.title} (Copy)`;

  const duplicate = await Resume.create(data);
  await User.findByIdAndUpdate(req.user._id, { $inc: { resumeCount: 1 } });

  res.status(201).json({ success: true, resume: duplicate });
});
