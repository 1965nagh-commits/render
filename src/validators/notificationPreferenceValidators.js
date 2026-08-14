const { body } = require('express-validator');

const update = [
  body('masterEnabled').optional().isBoolean(),
  body('dailyReminderEnabled').optional().isBoolean(),
  body('dailyReminderTime').optional().isString(),
  body('goalReminderEnabled').optional().isBoolean(),
  body('milestoneReminderEnabled').optional().isBoolean(),
  body('routineReminderEnabled').optional().isBoolean(),
  body('weeklyReflectionReminderEnabled').optional().isBoolean(),
  body('weeklyReflectionDay').optional().isInt({ min: 1, max: 7 }),
  body('weeklyReflectionTime').optional().isString(),
];

module.exports = { update };
