const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { MILESTONE_STATUS } = require('../constants/enums');

const milestoneSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    goalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: '', maxlength: 1000 },
    targetDate: { type: Date, default: null },
    isCompleted: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    status: { type: String, enum: MILESTONE_STATUS, default: 'upcoming' },
    progress: { type: Number, default: 0, min: 0, max: 1 },
  },
  buildSchemaOptions(['user', 'createdAt', 'updatedAt'])
);

milestoneSchema.index({ user: 1, goalId: 1 });

module.exports = mongoose.model('Milestone', milestoneSchema);
