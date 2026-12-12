const { Schema, model } = require('mongoose');
const STATUSES = ['Scheduled', 'Completed', 'Cancelled'];
const schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  applicationId: { type: Schema.Types.ObjectId, ref: 'Application', required: true },
  roundName: { type: String, required: true },
  interviewDate: { type: Date, required: true },
  interviewTime: { type: String, required: true },
  interviewMode: String, meetingLink: String, interviewerName: String, notes: String,
  status: { type: String, enum: STATUSES, default: 'Scheduled' },
}, { timestamps: true });
schema.index({ userId: 1, interviewDate: 1 });
module.exports = Object.assign(model('Interview', schema), { STATUSES });
