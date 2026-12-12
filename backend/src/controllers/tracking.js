const Interview = require('../models/Interview');
const Application = require('../models/Application');
const { ApiError, wrap } = require('../utils/http');

const owned = (req) => ({ _id: req.params.id, userId: req.userId });
const found = (d) => { if (!d) throw new ApiError(404, 'Interview not found'); return d; };
const today = () => new Date(new Date().toISOString().slice(0, 10));

// The linked application must belong to the caller, and new schedules cannot be in the past
const check = async (req, data) => {
  if (!(await Application.exists({ _id: data.applicationId, userId: req.userId }))) throw new ApiError(404, 'Application not found');
  if (data.status !== 'Completed' && data.status !== 'Cancelled' && new Date(data.interviewDate) < today()) throw new ApiError(422, 'Interview date cannot be in the past');
};

exports.list = wrap(async (req, res) => {
  const data = await Interview.find({ userId: req.userId }).sort('interviewDate interviewTime').populate('applicationId', 'companyName jobTitle');
  res.json({ success: true, data });
});
exports.get = wrap(async (req, res) => res.json({ success: true, data: found(await Interview.findOne(owned(req))) }));
exports.create = wrap(async (req, res) => {
  await check(req, req.data);
  res.status(201).json({ success: true, data: await Interview.create({ ...req.data, userId: req.userId }) });
});
exports.update = wrap(async (req, res) => {
  const doc = found(await Interview.findOne(owned(req)));
  doc.set(req.data);
  await check(req, doc);
  res.json({ success: true, data: await doc.save() });
});
exports.remove = wrap(async (req, res) => {
  found(await Interview.findOneAndDelete(owned(req)));
  res.json({ success: true, message: 'Interview deleted' });
});
exports.followups = wrap(async (req, res) => {
  const all = await Application.find({ userId: req.userId, followUpDate: { $ne: null } }).sort('followUpDate');
  res.json({ success: true, data: { overdue: all.filter((a) => a.followUpDate < today()), upcoming: all.filter((a) => a.followUpDate >= today()) } });
});
