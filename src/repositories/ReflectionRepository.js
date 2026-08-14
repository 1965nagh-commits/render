const BaseRepository = require('./BaseRepository');
const Reflection = require('../models/Reflection');

class ReflectionRepository extends BaseRepository {
  constructor() {
    super(Reflection);
  }

  findByWeekForUser(userId, weekStartDate) {
    return this.model.findOne({ user: userId, weekStartDate });
  }
}

module.exports = new ReflectionRepository();
