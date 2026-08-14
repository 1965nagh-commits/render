/**
 * Thin wrapper around a Mongoose model, scoped by convention to a single
 * user's data. Resource repositories extend this to inherit standard CRUD
 * without re-implementing it - only resource-specific queries live in the
 * subclass.
 */
class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findAllForUser(userId, filter = {}, options = {}) {
    let query = this.model.find({ user: userId, ...filter });
    if (options.sort) query = query.sort(options.sort);
    return query.exec();
  }

  async findByIdForUser(id, userId) {
    return this.model.findOne({ _id: id, user: userId }).exec();
  }

  async create(data) {
    return this.model.create(data);
  }

  async updateByIdForUser(id, userId, updates) {
    return this.model.findOneAndUpdate({ _id: id, user: userId }, updates, {
      new: true,
      runValidators: true,
    });
  }

  async deleteByIdForUser(id, userId) {
    return this.model.findOneAndDelete({ _id: id, user: userId });
  }
}

module.exports = BaseRepository;
