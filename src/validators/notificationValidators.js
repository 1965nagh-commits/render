const { body, param } = require('express-validator');
const { NOTIFICATION_TYPE } = require('../constants/enums');

const idParam = [param('id').isMongoId().withMessage('Invalid notification id')];

const create = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('body').trim().notEmpty().withMessage('Body is required').isLength({ max: 500 }),
  body('type').optional().isIn(NOTIFICATION_TYPE),
  body('isRead').optional().isBoolean(),
  body('relatedId').optional({ nullable: true }).isString(),
];

const update = [...idParam, ...create.map((rule) => rule.optional())];

module.exports = { create, update, idParam };
