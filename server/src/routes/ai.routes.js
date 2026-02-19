const express = require('express');
const router = express.Router();
const {
  generateBullets,
  generateSummary,
  suggestSkills,
  improveContent,
  atsScore,
} = require('../controllers/ai.controller');
const { protect } = require('../middleware/auth.middleware');
const { aiLimiter } = require('../middleware/rateLimiter.middleware');

router.use(protect);
router.use(aiLimiter);

router.post('/generate-bullets', generateBullets);
router.post('/generate-summary', generateSummary);
router.post('/suggest-skills', suggestSkills);
router.post('/improve-content', improveContent);
router.post('/ats-score', atsScore);

module.exports = router;
