const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const c = require('../controllers/auth');
const v = require('../validators');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { success: false, message: 'Too many attempts, try later' } });
router.post('/register', limiter, v.register, validate, c.register);
router.post('/login', limiter, v.login, validate, c.login);
router.get('/me', auth, c.me);
router.put('/profile', auth, v.profile, validate, c.profile);
router.put('/change-password', limiter, auth, v.changePassword, validate, c.changePassword);
module.exports = router;
