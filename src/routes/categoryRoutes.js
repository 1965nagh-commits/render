const { Router } = require('express');
const categoryController = require('../controllers/categoryController');
const validators = require('../validators/categoryValidators');
const validateRequest = require('../middleware/validateRequest');

const router = Router();

router.get('/', categoryController.list);
router.post('/', validators.create, validateRequest, categoryController.create);
router.delete('/:id', validators.idParam, validateRequest, categoryController.remove);

module.exports = router;
