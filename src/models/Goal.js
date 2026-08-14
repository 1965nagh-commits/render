const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { GOAL_STATUS, GOAL_PRIORITY, GOAL_FREQUENCY } = require('../constants/enums');

const goalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: '', maxlength: 1000 },
    category: { type: String, required: true, trim: true },
    colorIndex: { type: Number, default: 0 },
    icon: { type: String, default: 'flag' },
    status: { type: String, enum: GOAL_STATUS, default: 'active' },
    priority: { type: String, enum: GOAL_PRIORITY, default: 'medium' },
    startDate: { type: Date, default: null },
    targetDate: { type: Date, default: null },
    progress: { type: Number, default: 0, min: 0, max: 1 },
    frequency: { type: String, enum: GOAL_FREQUENCY, default: 'none' },
    preferredDays: { type: [Number], default: [] },
    preferredTime: { type: String, default: null },
  },
  buildSchemaOptions(['user', 'updatedAt'])
);

goalSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Goal', goalSchema);
