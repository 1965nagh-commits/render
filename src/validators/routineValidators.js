const { body, param } = require('express-validator');
const { ROUTINE_FREQUENCY } = require('../constants/enums');

const idParam = [param('id').isMongoId().withMessage('Invalid routine id')];

const create = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional().isString().isLength({ max: 1000 }),
  body('goalId').optional({ nullable: true }).isMongoId(),
  body('icon').optional().isString(),
  body('colorIndex').optional().isInt({ min: 0 }),
  body('frequency').optional().isIn(ROUTINE_FREQUENCY),
  body('customDays').optional().isArray(),
  body('time').notEmpty().withMessage('Time is required'),
  body('isActive').optional().isBoolean(),
  body('reminderEnabled').optional().isBoolean(),
  body('currentStreak').optional().isInt({ min: 0 }),
  body('dailyDurationMinutes').optional({ nullable: true }).isInt({ min: 0 }),
  body('weeklyFrequency').optional().isInt({ min: 0 }),
];

const update = [...idParam, ...create.map((rule) => rule.optional())];

module.exports = { create, update, idParam };
