const express = require('express');
const router = express.Router();
const { checkout, getStatus, cancel } = require('../controllers/payment.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.post('/checkout', checkout);
router.get('/status', getStatus);
router.post('/cancel', cancel);

module.exports = router;
