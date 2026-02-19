const aiService = require('../services/ai.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

exports.generateBullets = asyncHandler(async (req, res) => {
  const { jobTitle, company, jobDescription, existingBullets } = req.body;
  if (!jobTitle) throw new ApiError(400, 'jobTitle is required.');

  const result = await aiService.generateBullets({ jobTitle, company, jobDescription, existingBullets });
  res.json({ success: true, ...result });
});

exports.generateSummary = asyncHandler(async (req, res) => {
  const { experience, skills, targetRole } = req.body;
  const result = await aiService.generateSummary({ experience, skills, targetRole });
  res.json({ success: true, ...result });
});

exports.suggestSkills = asyncHandler(async (req, res) => {
  const { jobTitle, industry } = req.body;
  if (!jobTitle) throw new ApiError(400, 'jobTitle is required.');

  const result = await aiService.suggestSkills({ jobTitle, industry });
  res.json({ success: true, ...result });
});

exports.improveContent = asyncHandler(async (req, res) => {
  const { content, context } = req.body;
  if (!content) throw new ApiError(400, 'content is required.');

  const result = await aiService.improveContent({ content, context });
  res.json({ success: true, ...result });
});

exports.atsScore = asyncHandler(async (req, res) => {
  const { resumeContent, jobDescription } = req.body;
  if (!resumeContent || !jobDescription) {
    throw new ApiError(400, 'resumeContent and jobDescription are required.');
  }

  const result = await aiService.calculateAtsScore({ resumeContent, jobDescription });
  res.json({ success: true, ...result });
});
