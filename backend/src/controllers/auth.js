const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { ApiError, wrap } = require('../utils/http');

const session = (user) => ({ user, token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }) });

exports.register = wrap(async (req, res) => {
  const user = await User.create({ ...req.data, password: await bcrypt.hash(req.data.password, 12) });
  res.status(201).json({ success: true, data: session(user) });
});
exports.login = wrap(async (req, res) => {
  const user = await User.findOne({ email: req.data.email }).select('+password');
  if (!user || !(await bcrypt.compare(req.data.password, user.password))) throw new ApiError(401, 'Invalid email or password');
  res.json({ success: true, data: session(user) });
});
exports.me = wrap(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) throw new ApiError(401, 'Account not found');
  res.json({ success: true, data: user });
});
exports.profile = wrap(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.userId, req.data, { new: true });
  if (!user) throw new ApiError(404, 'Account not found');
  res.json({ success: true, data: user });
});
exports.changePassword = wrap(async (req, res) => {
  const user = await User.findById(req.userId).select('+password');
  if (!user || !(await bcrypt.compare(req.data.currentPassword, user.password))) throw new ApiError(400, 'Current password is incorrect');
  user.password = await bcrypt.hash(req.data.newPassword, 12);
  await user.save();
  res.json({ success: true, message: 'Password changed' });
});
