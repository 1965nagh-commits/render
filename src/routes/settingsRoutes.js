const { Router } = require('express');
const controller = require('../controllers/settingsController');
const validators = require('../validators/settingsValidators');
const validateRequest = require('../middleware/validateRequest');

const router = Router();

router.get('/', controller.get);
router.put('/', validators.update, validateRequest, controller.update);

module.exports = router;
