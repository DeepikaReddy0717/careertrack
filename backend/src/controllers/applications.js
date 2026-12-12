const Application = require('../models/Application');
const Interview = require('../models/Interview');
const { ApiError, wrap } = require('../utils/http');

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Every single-record query includes userId, so other users' records look nonexistent
const owned = (req) => ({ _id: req.params.id, userId: req.userId });
const found = (doc) => { if (!doc) throw new ApiError(404, 'Application not found'); return doc; };

exports.list = wrap(async (req, res) => {
  const { search, location, status, from, to, sort = '-applicationDate' } = req.query;
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const filter = { userId: req.userId };
  if (search) filter.$or = ['companyName', 'jobTitle'].map((f) => ({ [f]: new RegExp(escape(search), 'i') }));
  if (location) filter.location = new RegExp(escape(location), 'i');
  if (status) filter.status = status;
  if (from || to) filter.applicationDate = { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(to) }) };
  const [items, total] = await Promise.all([
    Application.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    Application.countDocuments(filter),
  ]);
  res.json({ success: true, data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
});
exports.create = wrap(async (req, res) => {
  const doc = await Application.create({ ...req.data, userId: req.userId });
  res.status(201).json({ success: true, data: doc });
});
exports.get = wrap(async (req, res) => {
  res.json({ success: true, data: found(await Application.findOne(owned(req))) });
});
exports.update = wrap(async (req, res) => {
  const doc = await Application.findOneAndUpdate(owned(req), { ...req.data, lastUpdated: new Date() }, { new: true, runValidators: true });
  res.json({ success: true, data: found(doc) });
});
exports.remove = wrap(async (req, res) => {
  found(await Application.findOneAndDelete(owned(req)));
  await Interview.deleteMany({ applicationId: req.params.id, userId: req.userId });
  res.json({ success: true, message: 'Application deleted' });
});
