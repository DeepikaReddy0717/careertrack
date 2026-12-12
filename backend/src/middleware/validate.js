const { validationResult, matchedData } = require('express-validator');
module.exports = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array().map((e) => ({ field: e.path, message: e.msg }));
    return res.status(422).json({ success: false, message: 'Validation failed', errors });
  }
  // Only validated body fields reach controllers, so a client cannot set userId
  req.data = matchedData(req, { locations: ['body'] });
  next();
};
