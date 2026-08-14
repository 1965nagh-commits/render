const createCrudRoutes = require('./createCrudRoutes');
const actionController = require('../controllers/actionController');
const validators = require('../validators/actionValidators');

module.exports = createCrudRoutes(actionController, validators, {
  listValidators: validators.listQuery,
});
