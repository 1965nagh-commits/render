const createCrudRoutes = require('./createCrudRoutes');
const milestoneController = require('../controllers/milestoneController');
const validators = require('../validators/milestoneValidators');

module.exports = createCrudRoutes(milestoneController, validators, {
  listValidators: validators.listQuery,
});
