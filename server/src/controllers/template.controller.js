const Template = require('../models/Template');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

exports.getTemplates = asyncHandler(async (req, res) => {
  const templates = await Template.find({ isActive: true }).sort({ sortOrder: 1 });
  res.json({ success: true, templates });
});

exports.getTemplate = asyncHandler(async (req, res) => {
  const template = await Template.findOne({ slug: req.params.slug, isActive: true });
  if (!template) {
    throw new ApiError(404, 'Template not found.');
  }
  res.json({ success: true, template });
});
