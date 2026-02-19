const express = require('express');
const router = express.Router();
const { getTemplates, getTemplate } = require('../controllers/template.controller');

router.get('/', getTemplates);
router.get('/:slug', getTemplate);

module.exports = router;
