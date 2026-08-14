const BaseRepository = require('./BaseRepository');
const Category = require('../models/Category');

class CategoryRepository extends BaseRepository {
  constructor() {
    super(Category);
  }

  findByNameForUser(userId, name) {
    return this.model.findOne({ user: userId, name });
  }
}

module.exports = new CategoryRepository();
