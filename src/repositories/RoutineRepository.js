const BaseRepository = require('./BaseRepository');
const Routine = require('../models/Routine');

class RoutineRepository extends BaseRepository {
  constructor() {
    super(Routine);
  }
}

module.exports = new RoutineRepository();
