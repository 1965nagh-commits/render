const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { NOTIFICATION_TYPE } = require('../constants/enums');

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    body: { type: String, required: true, maxlength: 500 },
    type: { type: String, enum: NOTIFICATION_TYPE, default: 'system' },
    isRead: { type: Boolean, default: false },
    relatedId: { type: String, default: null },
  },
  buildSchemaOptions(['user', 'updatedAt'])
);

notificationSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
