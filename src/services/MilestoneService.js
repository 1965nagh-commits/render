const BaseService = require('./BaseService');
const milestoneRepository = require('../repositories/MilestoneRepository');
const Action = require('../models/Action');

class MilestoneService extends BaseService {
  constructor() {
    super(milestoneRepository, 'Milestone');
  }

  listForGoal(userId, goalId) {
    return this.repository.findForGoal(userId, goalId);
  }

  /** Deleting a milestone unlinks (not deletes) its actions - they still belong to the goal. */
  async remove(userId, id) {
    const milestone = await super.remove(userId, id);
    await Action.updateMany({ user: userId, milestoneId: id }, { milestoneId: null });
    return milestone;
  }
}

module.exports = new MilestoneService();
