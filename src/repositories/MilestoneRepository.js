const BaseRepository = require('./BaseRepository');
const Milestone = require('../models/Milestone');

class MilestoneRepository extends BaseRepository {
  constructor() {
    super(Milestone);
  }

  findForGoal(userId, goalId) {
    return this.model.find({ user: userId, goalId }).sort({ order: 1 });
  }
}

module.exports = new MilestoneRepository();
