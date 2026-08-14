const BaseRepository = require('./BaseRepository');
const Action = require('../models/Action');

class ActionRepository extends BaseRepository {
  constructor() {
    super(Action);
  }

  findForGoal(userId, goalId) {
    return this.model.find({ user: userId, goalId }).sort({ dueDate: 1 });
  }

  findForDateRange(userId, start, end) {
    return this.model.find({ user: userId, dueDate: { $gte: start, $lte: end } }).sort({ dueDate: 1 });
  }
}

module.exports = new ActionRepository();
