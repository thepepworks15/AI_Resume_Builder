const express = require('express');
const router = express.Router();
const { getSessions, revokeSession, revokeAllOtherSessions } = require('../controllers/session.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.route('/').get(getSessions).delete(revokeAllOtherSessions);
router.route('/:id').delete(revokeSession);

module.exports = router;
