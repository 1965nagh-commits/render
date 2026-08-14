const createCrudController = require('./createCrudController');
const goalService = require('../services/GoalService');

module.exports = createCrudController(goalService, 'Goal');
