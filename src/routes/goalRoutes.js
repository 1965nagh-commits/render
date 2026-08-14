const createCrudRoutes = require('./createCrudRoutes');
const goalController = require('../controllers/goalController');
const validators = require('../validators/goalValidators');

module.exports = createCrudRoutes(goalController, validators);
