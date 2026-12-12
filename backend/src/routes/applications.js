const router = require('express').Router();
const c = require('../controllers/applications');
const v = require('../validators');
const validate = require('../middleware/validate');

router.use(require('../middleware/auth'));
router.route('/').get(v.list, validate, c.list).post(v.createApplication, validate, c.create);
router.route('/:id')
  .get(v.id, validate, c.get)
  .put(v.id, v.updateApplication, validate, c.update)
  .delete(v.id, validate, c.remove);
module.exports = router;
