const BaseService = require('./BaseService');
const goalRepository = require('../repositories/GoalRepository');
const Milestone = require('../models/Milestone');
const Action = require('../models/Action');
const Routine = require('../models/Routine');

class GoalService extends BaseService {
  constructor() {
    super(goalRepository, 'Goal');
  }

  /** Deleting a goal cascades to its milestones, actions and routines so no orphaned records remain. */
  async remove(userId, id) {
    const goal = await super.remove(userId, id);
    await Promise.all([
      Milestone.deleteMany({ user: userId, goalId: id }),
      Action.deleteMany({ user: userId, goalId: id }),
      Routine.deleteMany({ user: userId, goalId: id }),
    ]);
    return goal;
  }
}

module.exports = new GoalService();
