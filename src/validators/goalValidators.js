const { body, param } = require('express-validator');
const { GOAL_STATUS, GOAL_PRIORITY, GOAL_FREQUENCY } = require('../constants/enums');

const idParam = [param('id').isMongoId().withMessage('Invalid goal id')];

const create = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional().isString().isLength({ max: 1000 }),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('colorIndex').optional().isInt({ min: 0 }),
  body('icon').optional().isString(),
  body('status').optional().isIn(GOAL_STATUS),
  body('priority').optional().isIn(GOAL_PRIORITY),
  body('startDate').optional({ nullable: true }).isISO8601(),
  body('targetDate').optional({ nullable: true }).isISO8601(),
  body('progress').optional().isFloat({ min: 0, max: 1 }),
  body('frequency').optional().isIn(GOAL_FREQUENCY),
  body('preferredDays').optional().isArray(),
  body('preferredTime').optional({ nullable: true }).isString(),
];

const update = [...idParam, ...create.map((rule) => rule.optional())];

module.exports = { create, update, idParam };
