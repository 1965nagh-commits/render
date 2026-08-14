const createCrudController = require('./createCrudController');
const reflectionService = require('../services/ReflectionService');

module.exports = createCrudController(reflectionService, 'Reflection');
