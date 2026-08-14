const { body, param } = require('express-validator');

const idParam = [param('id').isMongoId().withMessage('Invalid category id')];

const create = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 40 }),
  body('icon').optional().isString(),
  body('colorIndex').optional().isInt({ min: 0 }),
];

module.exports = { create, idParam };
