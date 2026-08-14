const { body, param, query } = require('express-validator');
const { ACTION_PRIORITY, ACTION_STATUS, ACTION_FREQUENCY } = require('../constants/enums');

const idParam = [param('id').isMongoId().withMessage('Invalid action id')];

const listQuery = [
  query('goalId').optional().isMongoId(),
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
];

const create = [
  body('goalId').optional({ nullable: true }).isMongoId(),
  body('milestoneId').optional({ nullable: true }).isMongoId(),
  body('routineId').optional({ nullable: true }).isMongoId(),
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional().isString().isLength({ max: 1000 }),
  body('dueDate').isISO8601().withMessage('A valid dueDate is required'),
  body('time').optional({ nullable: true }).isString(),
  body('isCompleted').optional().isBoolean(),
  body('priority').optional().isIn(ACTION_PRIORITY),
  body('status').optional().isIn(ACTION_STATUS),
  body('frequency').optional().isIn(ACTION_FREQUENCY),
  body('durationMinutes').optional({ nullable: true }).isInt({ min: 0 }),
];

const update = [...idParam, ...create.map((rule) => rule.optional())];

module.exports = { create, update, idParam, listQuery };
