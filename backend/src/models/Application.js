const { Schema, model } = require('mongoose');
const STATUSES = ['Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];
const WORK_MODES = ['Remote', 'Hybrid', 'On-site'];
const schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true, trim: true },
  jobTitle: { type: String, required: true, trim: true },
  jobDescription: String,
  location: String,
  workMode: { type: String, enum: WORK_MODES },
  employmentType: String,
  salary: String,
  jobLink: String,
  applicationDate: { type: Date, default: Date.now },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  source: String,
  notes: String,
  followUpDate: Date,
  lastUpdated: { type: Date, default: Date.now },
}, { timestamps: true });
schema.index({ userId: 1, status: 1 });
schema.index({ userId: 1, applicationDate: -1 });
schema.index({ userId: 1, companyName: 1 });
module.exports = Object.assign(model('Application', schema), { STATUSES, WORK_MODES });
