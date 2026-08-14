const BaseService = require('./BaseService');
const actionRepository = require('../repositories/ActionRepository');

class ActionService extends BaseService {
  constructor() {
    super(actionRepository, 'Action');
  }

  listForGoal(userId, goalId) {
    return this.repository.findForGoal(userId, goalId);
  }

  listForDateRange(userId, start, end) {
    return this.repository.findForDateRange(userId, start, end);
  }
}

module.exports = new ActionService();
