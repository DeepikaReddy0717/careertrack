const router = require('express').Router();
const { body } = require('express-validator');
const c = require('../controllers/tracking');
const v = require('../validators');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const Interview = require('../models/Interview');

const rules = (partial) => {
  const f = (name) => (partial ? body(name).optional() : body(name));
  return [
    f('applicationId').isMongoId(), f('roundName').isString().trim().notEmpty(),
    f('interviewDate').isISO8601(), f('interviewTime').matches(/^([01]\d|2[0-3]):[0-5]\d$/),
    body(['interviewMode', 'interviewerName', 'notes']).optional().isString().isLength({ max: 2000 }),
    body('meetingLink').optional({ values: 'falsy' }).isURL({ protocols: ['http', 'https'], require_protocol: true }),
    body('status').optional().isIn(Interview.STATUSES),
  ];
};
router.use(['/interviews', '/followups'], auth);
router.get('/followups', c.followups);
router.route('/interviews').get(c.list).post(rules(false), validate, c.create);
router.route('/interviews/:id').get(v.id, validate, c.get).put(v.id, rules(true), validate, c.update).delete(v.id, validate, c.remove);
module.exports = router;
