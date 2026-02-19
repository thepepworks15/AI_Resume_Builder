const Session = require('../models/Session');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const hashToken = require('../utils/hashToken');

exports.getSessions = asyncHandler(async (req, res) => {
  const sessions = await Session.find({ user: req.user._id })
    .sort({ lastActiveAt: -1 })
    .select('device browser os ip lastActiveAt createdAt');

  const sessionsWithCurrent = sessions.map((s) => ({
    _id: s._id,
    device: s.device,
    browser: s.browser,
    os: s.os,
    ip: s.ip,
    lastActiveAt: s.lastActiveAt,
    createdAt: s.createdAt,
    isCurrent: req.sessionId ? s._id.toString() === req.sessionId : false,
  }));

  res.json({ success: true, sessions: sessionsWithCurrent });
});

exports.revokeSession = asyncHandler(async (req, res) => {
  const session = await Session.findOne({ _id: req.params.id, user: req.user._id });
  if (!session) {
    throw new ApiError(404, 'Session not found.');
  }

  // Prevent revoking current session through this endpoint
  const token = req.headers.authorization?.split(' ')[1];
  if (token && session.tokenHash === hashToken(token)) {
    throw new ApiError(400, 'Cannot revoke current session. Use logout instead.');
  }

  await session.deleteOne();
  res.json({ success: true, message: 'Session revoked.' });
});

exports.revokeAllOtherSessions = asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  const currentHash = token ? hashToken(token) : null;

  const result = await Session.deleteMany({
    user: req.user._id,
    ...(currentHash && { tokenHash: { $ne: currentHash } }),
  });

  res.json({
    success: true,
    message: `${result.deletedCount} session(s) revoked.`,
    revokedCount: result.deletedCount,
  });
});
