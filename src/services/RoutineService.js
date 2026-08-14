const BaseService = require('./BaseService');
const routineRepository = require('../repositories/RoutineRepository');

class RoutineService extends BaseService {
  constructor() {
    super(routineRepository, 'Routine');
  }
}

module.exports = new RoutineService();
