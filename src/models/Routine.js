const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { ROUTINE_FREQUENCY } = require('../constants/enums');

const routineSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: '', maxlength: 1000 },
    goalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', default: null, index: true },
    icon: { type: String, default: 'self_improvement' },
    colorIndex: { type: Number, default: 0 },
    frequency: { type: String, enum: ROUTINE_FREQUENCY, default: 'daily' },
    customDays: { type: [Number], default: [] },
    time: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    reminderEnabled: { type: Boolean, default: true },
    currentStreak: { type: Number, default: 0 },
    dailyDurationMinutes: { type: Number, default: null },
    weeklyFrequency: { type: Number, default: 0 },
  },
  buildSchemaOptions(['user', 'createdAt', 'updatedAt'])
);

module.exports = mongoose.model('Routine', routineSchema);
