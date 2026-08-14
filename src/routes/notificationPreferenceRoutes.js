const { Router } = require('express');
const controller = require('../controllers/notificationPreferenceController');
const validators = require('../validators/notificationPreferenceValidators');
const validateRequest = require('../middleware/validateRequest');

const router = Router();

router.get('/', controller.get);
router.put('/', validators.update, validateRequest, controller.update);

module.exports = router;
