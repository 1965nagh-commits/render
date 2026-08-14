const ApiError = require('../utils/ApiError');

/**
 * Ownership-checked CRUD on top of a [BaseRepository]. Resource services
 * either use this directly (when there's no extra business logic) or extend
 * it to add resource-specific rules.
 */
class BaseService {
  constructor(repository, resourceName) {
    this.repository = repository;
    this.resourceName = resourceName;
  }

  list(userId, filter = {}, options = {}) {
    return this.repository.findAllForUser(userId, filter, options);
  }

  async getById(userId, id) {
    const doc = await this.repository.findByIdForUser(id, userId);
    if (!doc) throw ApiError.notFound(`${this.resourceName} not found`);
    return doc;
  }

  create(userId, data) {
    return this.repository.create({ ...data, user: userId });
  }

  async update(userId, id, updates) {
    const doc = await this.repository.updateByIdForUser(id, userId, updates);
    if (!doc) throw ApiError.notFound(`${this.resourceName} not found`);
    return doc;
  }

  async remove(userId, id) {
    const doc = await this.repository.deleteByIdForUser(id, userId);
    if (!doc) throw ApiError.notFound(`${this.resourceName} not found`);
    return doc;
  }
}

module.exports = BaseService;
