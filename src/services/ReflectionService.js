const BaseService = require('./BaseService');
const reflectionRepository = require('../repositories/ReflectionRepository');

module.exports = new BaseService(reflectionRepository, 'Reflection');
