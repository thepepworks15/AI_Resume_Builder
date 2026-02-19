const { verifyToken } = require('../utils/tokenHelper');
const User = require('../models/User');
const Session = require('../models/Session');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const hashToken = require('../utils/hashToken');

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new ApiError(401, 'Not authorized. No token provided.');
  }

  try {
    const decoded = verifyToken(token);
    req.user = await User.findById(decoded.id);
    if (!req.user) {
      throw new ApiError(401, 'User no longer exists.');
    }

    // Track session activity (non-blocking)
    await trackSession(req, token);

    next();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(401, 'Not authorized. Invalid token.');
  }
});

/**
 * Updates session lastActiveAt (throttled to every 5 minutes)
 * and attaches req.sessionId for downstream use.
 */
async function trackSession(req, token) {
  try {
    const tokenH = hashToken(token);
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    // Only update lastActiveAt if older than 5 minutes
    const updated = await Session.findOneAndUpdate(
      { tokenHash: tokenH, user: req.user._id, lastActiveAt: { $lt: fiveMinutesAgo } },
      { lastActiveAt: new Date() },
      { new: true }
    );

    if (updated) {
      req.sessionId = updated._id.toString();
    } else {
      // Session was recently active — just look it up for the ID
      const existing = await Session.findOne(
        { tokenHash: tokenH, user: req.user._id },
        { _id: 1 }
      );
      if (existing) req.sessionId = existing._id.toString();
    }
  } catch {
    // Session tracking failure should never block the request
  }
}

module.exports = { protect };
