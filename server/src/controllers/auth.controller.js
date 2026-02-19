const User = require('../models/User');
const Session = require('../models/Session');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { generateToken } = require('../utils/tokenHelper');
const hashToken = require('../utils/hashToken');
const parseUserAgent = require('../utils/parseUserAgent');

/**
 * Create a session record for a login/register event.
 */
const createSession = async (userId, token, req) => {
  const { browser, os, device } = parseUserAgent(req.headers['user-agent']);
  const ip = req.ip || req.connection?.remoteAddress || 'Unknown';

  const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';
  const days = parseInt(jwtExpiresIn) || 7;
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

  const session = await Session.create({
    user: userId,
    tokenHash: hashToken(token),
    device,
    browser,
    os,
    ip,
    expiresAt,
  });

  return session._id;
};

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, 'Email already registered.');
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);
  const sessionId = await createSession(user._id, token, req);

  res.status(201).json({
    success: true,
    token,
    sessionId,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      subscription: user.subscription,
    },
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Please provide email and password.');
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const token = generateToken(user._id);
  const sessionId = await createSession(user._id, token, req);

  res.json({
    success: true,
    token,
    sessionId,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      subscription: user.subscription,
    },
  });
});

exports.logout = asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    await Session.deleteOne({ tokenHash: hashToken(token), user: req.user._id });
  }
  res.json({ success: true, message: 'Logged out successfully.' });
});

exports.logoutAll = asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  const currentHash = token ? hashToken(token) : null;

  // Delete all sessions except the current one
  const result = await Session.deleteMany({
    user: req.user._id,
    ...(currentHash && { tokenHash: { $ne: currentHash } }),
  });

  res.json({
    success: true,
    message: `${result.deletedCount} other session(s) revoked.`,
    revokedCount: result.deletedCount,
  });
});

exports.getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      subscription: req.user.subscription,
      resumeCount: req.user.resumeCount,
      createdAt: req.user.createdAt,
    },
  });
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const { name, avatar } = req.body;
  const updates = {};
  if (name) updates.name = name;
  if (avatar !== undefined) updates.avatar = avatar;

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  res.json({
    success: true,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      subscription: user.subscription,
    },
  });
});
