const { body } = require('express-validator');
const { THEME_MODE } = require('../constants/enums');

const update = [body('themeMode').optional().isIn(THEME_MODE)];

module.exports = { update };
