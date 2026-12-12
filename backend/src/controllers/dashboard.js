const { Types } = require('mongoose');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const { wrap } = require('../utils/http');

// aggregate() does not cast strings to ObjectId, unlike find()
const mine = (req) => ({ $match: { userId: new Types.ObjectId(req.userId) } });
const byStatus = (req) => Application.aggregate([mine(req), { $group: { _id: '$status', count: { $sum: 1 } } }]);

exports.stats = wrap(async (req, res) => {
  const counts = Object.fromEntries(Application.STATUSES.map((s) => [s, 0]));
  (await byStatus(req)).forEach((r) => { counts[r._id] = r.count; });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const successRate = total ? Math.round((counts.Selected / total) * 100) : 0;
  const recent = await Application.find({ userId: req.userId }).sort('-createdAt').limit(5);
  const day = new Date(new Date().toISOString().slice(0, 10));
  const [upcoming, reminders, interviewed] = await Promise.all([
    Interview.find({ userId: req.userId, status: 'Scheduled', interviewDate: { $gte: day } }).sort('interviewDate').limit(5).populate('applicationId', 'companyName'),
    Application.find({ userId: req.userId, followUpDate: { $ne: null } }).sort('followUpDate').limit(5),
    Interview.distinct('applicationId', { userId: req.userId, status: { $ne: 'Cancelled' } }),
  ]);
  // "Reached interview" = has an interview record, or is in Interview/Selected status
  const reached = await Application.countDocuments({ userId: req.userId, $or: [{ _id: { $in: interviewed } }, { status: { $in: ['Interview', 'Selected'] } }] });
  const selectedAfter = await Application.countDocuments({ userId: req.userId, status: 'Selected' });
  const interviewRate = total ? Math.round((reached / total) * 100) : 0;
  const conversionRate = reached ? Math.round((selectedAfter / reached) * 100) : 0;
  res.json({ success: true, data: { total, counts, successRate, interviewRate, conversionRate, recent, upcoming, reminders } });
});
exports.charts = wrap(async (req, res) => {
  const [status, monthly] = await Promise.all([
    byStatus(req),
    Application.aggregate([
      mine(req),
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$applicationDate' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);
  res.json({ success: true, data: {
    status: status.map((r) => ({ status: r._id, count: r.count })),
    monthly: monthly.map((r) => ({ month: r._id, count: r.count })),
  } });
});
