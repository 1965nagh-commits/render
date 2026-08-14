const BaseRepository = require('./BaseRepository');
const Goal = require('../models/Goal');

class GoalRepository extends BaseRepository {
  constructor() {
    super(Goal);
  }
}

module.exports = new GoalRepository();
