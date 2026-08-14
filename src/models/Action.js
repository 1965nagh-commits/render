const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { ACTION_PRIORITY, ACTION_STATUS, ACTION_FREQUENCY } = require('../constants/enums');

const actionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    goalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', default: null, index: true },
    milestoneId: { type: mongoose.Schema.Types.ObjectId, ref: 'Milestone', default: null, index: true },
    routineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Routine', default: null },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: '', maxlength: 1000 },
    dueDate: { type: Date, required: true },
    time: { type: String, default: null },
    isCompleted: { type: Boolean, default: false },
    priority: { type: String, enum: ACTION_PRIORITY, default: 'medium' },
    status: { type: String, enum: ACTION_STATUS, default: 'upcoming' },
    frequency: { type: String, enum: ACTION_FREQUENCY, default: 'once' },
    durationMinutes: { type: Number, default: null },
  },
  buildSchemaOptions(['user', 'createdAt', 'updatedAt'])
);

actionSchema.index({ user: 1, dueDate: 1 });

module.exports = mongoose.model('Action', actionSchema);
