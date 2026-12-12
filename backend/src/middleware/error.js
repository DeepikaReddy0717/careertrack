exports.notFound = (req, res) => res.status(404).json({ success: false, message: 'Route not found' });
exports.errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === 11000) { status = 409; message = 'Email already registered'; }
  if (err.name === 'CastError') { status = 400; message = 'Invalid id or value'; }
  if (status === 500) { console.error(err); message = 'Server error'; }
  res.status(status).json({ success: false, message });
};
