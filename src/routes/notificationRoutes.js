const createCrudRoutes = require('./createCrudRoutes');
const notificationController = require('../controllers/notificationController');
const validators = require('../validators/notificationValidators');

const router = createCrudRoutes(notificationController, validators);
router.patch('/read-all', notificationController.markAllRead);

module.exports = router;
