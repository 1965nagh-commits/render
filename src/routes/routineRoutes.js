const createCrudRoutes = require('./createCrudRoutes');
const routineController = require('../controllers/routineController');
const validators = require('../validators/routineValidators');

module.exports = createCrudRoutes(routineController, validators);
