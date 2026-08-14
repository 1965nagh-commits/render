const createCrudController = require('./createCrudController');
const routineService = require('../services/RoutineService');

module.exports = createCrudController(routineService, 'Routine');
