const createCrudController = require('./createCrudController');
const categoryService = require('../services/CategoryService');

module.exports = createCrudController(categoryService, 'Category');
