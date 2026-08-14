const BaseService = require('./BaseService');
const categoryRepository = require('../repositories/CategoryRepository');
const ApiError = require('../utils/ApiError');

const DEFAULT_CATEGORIES = [
  { name: 'Health', icon: 'fitness_center', colorIndex: 0 },
  { name: 'Learning', icon: 'menu_book', colorIndex: 4 },
  { name: 'Career', icon: 'work', colorIndex: 1 },
  { name: 'Finance', icon: 'savings', colorIndex: 2 },
  { name: 'Personal', icon: 'self_improvement', colorIndex: 6 },
  { name: 'Relationships', icon: 'favorite', colorIndex: 7 },
  { name: 'Productivity', icon: 'flag', colorIndex: 3 },
];

class CategoryService extends BaseService {
  constructor() {
    super(categoryRepository, 'Category');
  }

  /** Seeds the default category set the first time a user asks for their categories. */
  async list(userId) {
    const existing = await this.repository.findAllForUser(userId);
    if (existing.length > 0) return existing;

    await Promise.all(
      DEFAULT_CATEGORIES.map((category) =>
        this.repository.create({ ...category, user: userId, isCustom: false })
      )
    );
    return this.repository.findAllForUser(userId);
  }

  async create(userId, data) {
    const existing = await this.repository.findByNameForUser(userId, data.name);
    if (existing) {
      throw ApiError.conflict('A category with this name already exists');
    }
    return super.create(userId, { ...data, isCustom: true });
  }
}

module.exports = new CategoryService();
