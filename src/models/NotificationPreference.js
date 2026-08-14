const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');

const notificationPreferenceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    masterEnabled: { type: Boolean, default: true },
    dailyReminderEnabled: { type: Boolean, default: true },
    dailyReminderTime: { type: String, default: '08:00' },
    goalReminderEnabled: { type: Boolean, default: true },
    milestoneReminderEnabled: { type: Boolean, default: true },
    routineReminderEnabled: { type: Boolean, default: true },
    weeklyReflectionReminderEnabled: { type: Boolean, default: true },
    weeklyReflectionDay: { type: Number, default: 7 },
    weeklyReflectionTime: { type: String, default: '18:00' },
  },
  buildSchemaOptions(['user', 'createdAt', 'updatedAt'])
);

module.exports = mongoose.model('NotificationPreference', notificationPreferenceSchema);
