const createCrudController = require('./createCrudController');
const milestoneService = require('../services/MilestoneService');

module.exports = createCrudController(milestoneService, 'Milestone', {
  listHandler: (req) =>
    req.query.goalId
      ? milestoneService.listForGoal(req.user.id, req.query.goalId)
      : milestoneService.list(req.user.id),
});
