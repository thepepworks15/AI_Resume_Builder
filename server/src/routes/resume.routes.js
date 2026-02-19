const express = require('express');
const router = express.Router();
const {
  getResumes,
  getResume,
  createResume,
  updateResume,
  updateSectionOrder,
  deleteResume,
  duplicateResume,
} = require('../controllers/resume.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.route('/').get(getResumes).post(createResume);
router.route('/:id').get(getResume).put(updateResume).delete(deleteResume);
router.patch('/:id/sections', updateSectionOrder);
router.post('/:id/duplicate', duplicateResume);

module.exports = router;
