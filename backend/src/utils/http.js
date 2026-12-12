class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
// Forwards errors from async handlers to the central error handler
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
module.exports = { ApiError, wrap };
