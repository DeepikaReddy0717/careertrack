const { body, query, param } = require('express-validator');
const { STATUSES, WORK_MODES } = require('../models/Application');

const text = (f, max = 200) => body(f).optional().isString().trim().isLength({ max });
const password = (f) => body(f).isString().isLength({ min: 8, max: 72 }).withMessage('Use 8 to 72 characters');
const email = body('email').isEmail().withMessage('Enter a valid email').toLowerCase();
const name = body('name').isString().trim().notEmpty().isLength({ max: 80 });

const application = (partial) => {
  const required = (f) => {
    const chain = body(f);
    if (partial) chain.optional();
    return chain.isString().trim().notEmpty().withMessage('Required').isLength({ max: 200 });
  };
  return [
    required('companyName'), required('jobTitle'),
    text('jobDescription', 5000), text('location'), text('employmentType'), text('salary'), text('source'), text('notes', 2000),
    body('workMode').optional().isIn(WORK_MODES),
    body('status').optional().isIn(STATUSES),
    body('jobLink').optional({ values: 'falsy' }).isURL({ protocols: ['http', 'https'], require_protocol: true }),
    body('applicationDate').optional().isISO8601(),
    body('followUpDate').optional({ values: 'null' }).isISO8601(),
  ];
};

module.exports = {
  register: [name, email, password('password')],
  login: [email, body('password').isString().notEmpty()],
  profile: [name],
  changePassword: [body('currentPassword').isString().notEmpty(), password('newPassword')],
  createApplication: application(false),
  updateApplication: application(true),
  id: [param('id').isMongoId()],
  list: [
    query(['search', 'location']).optional().isString().isLength({ max: 100 }),
    query('status').optional({ values: 'falsy' }).isIn(STATUSES),
    query(['from', 'to']).optional({ values: 'falsy' }).isISO8601(),
    query('sort').optional().isIn(['applicationDate', '-applicationDate', 'companyName', '-companyName']),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 }),
  ],
};
