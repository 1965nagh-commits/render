const createCrudController = require('./createCrudController');
const actionService = require('../services/ActionService');

module.exports = createCrudController(actionService, 'Action', {
  listHandler: (req) => {
    const { goalId, startDate, endDate } = req.query;
    if (goalId) return actionService.listForGoal(req.user.id, goalId);
    if (startDate && endDate) {
      return actionService.listForDateRange(req.user.id, new Date(startDate), new Date(endDate));
    }
    return actionService.list(req.user.id);
  },
});
