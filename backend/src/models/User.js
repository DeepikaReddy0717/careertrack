const { Schema, model } = require('mongoose');
const schema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true });
schema.set('toJSON', { transform: (doc, ret) => { delete ret.password; return ret; } });
module.exports = model('User', schema);
