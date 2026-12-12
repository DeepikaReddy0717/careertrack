const jwt = require('jsonwebtoken');
const { ApiError } = require('../utils/http');
module.exports = (req, res, next) => {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) return next(new ApiError(401, 'Login required'));
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    next(new ApiError(401, 'Session expired or invalid'));
  }
};
