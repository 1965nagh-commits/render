const createCrudRoutes = require('./createCrudRoutes');
const reflectionController = require('../controllers/reflectionController');
const validators = require('../validators/reflectionValidators');

module.exports = createCrudRoutes(reflectionController, validators);
