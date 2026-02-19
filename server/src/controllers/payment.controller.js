const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

exports.checkout = asyncHandler(async (req, res) => {
  const { plan } = req.body;
  if (!['pro', 'premium'].includes(plan)) {
    throw new ApiError(400, 'Invalid plan. Choose "pro" or "premium".');
  }

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 95% success rate for realism
  if (Math.random() < 0.05) {
    throw new ApiError(402, 'Payment declined. Please try again.');
  }

  const expiresAt = new Date();
  expiresAt.setFullYear(expiresAt.getFullYear() + 1);

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      'subscription.plan': plan,
      'subscription.activatedAt': new Date(),
      'subscription.expiresAt': expiresAt,
    },
    { new: true }
  );

  res.json({
    success: true,
    transactionId: `mock_txn_${Date.now()}`,
    subscription: user.subscription,
  });
});

exports.getStatus = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    subscription: req.user.subscription,
  });
});

exports.cancel = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    'subscription.plan': 'free',
    'subscription.expiresAt': null,
  });

  res.json({
    success: true,
    message: 'Subscription cancelled.',
  });
});
