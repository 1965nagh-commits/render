const { body, param } = require('express-validator');
const { REFLECTION_MOOD } = require('../constants/enums');

const idParam = [param('id').isMongoId().withMessage('Invalid reflection id')];

const create = [
  body('weekStartDate').isISO8601().withMessage('A valid weekStartDate is required'),
  body('mood').optional({ nullable: true }).isIn(REFLECTION_MOOD),
  body('rating').optional().isInt({ min: 0, max: 5 }),
  body('wins').optional().isArray(),
  body('challenges').optional().isArray(),
  body('biggestAchievement').optional().isString().isLength({ max: 500 }),
  body('biggestObstacle').optional().isString().isLength({ max: 500 }),
  body('lessonsLearned').optional().isString().isLength({ max: 1000 }),
  body('nextWeekFocus').optional().isString().isLength({ max: 1000 }),
  body('completionRate').optional().isFloat({ min: 0, max: 1 }),
  body('tasksCompleted').optional().isInt({ min: 0 }),
  body('tasksPlanned').optional().isInt({ min: 0 }),
];

const update = [...idParam, ...create.map((rule) => rule.optional())];

module.exports = { create, update, idParam };
