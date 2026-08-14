const { body, param, query } = require('express-validator');
const { MILESTONE_STATUS } = require('../constants/enums');

const idParam = [param('id').isMongoId().withMessage('Invalid milestone id')];

const listQuery = [query('goalId').optional().isMongoId()];

const create = [
  body('goalId').isMongoId().withMessage('A valid goalId is required'),
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional().isString().isLength({ max: 1000 }),
  body('targetDate').optional({ nullable: true }).isISO8601(),
  body('isCompleted').optional().isBoolean(),
  body('order').optional().isInt(),
  body('status').optional().isIn(MILESTONE_STATUS),
  body('progress').optional().isFloat({ min: 0, max: 1 }),
];

const update = [...idParam, ...create.map((rule) => rule.optional())];

module.exports = { create, update, idParam, listQuery };
