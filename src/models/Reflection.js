const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { REFLECTION_MOOD } = require('../constants/enums');

const reflectionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    weekStartDate: { type: Date, required: true },
    mood: { type: String, enum: REFLECTION_MOOD, default: null },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    wins: { type: [String], default: [] },
    challenges: { type: [String], default: [] },
    biggestAchievement: { type: String, default: '', maxlength: 500 },
    biggestObstacle: { type: String, default: '', maxlength: 500 },
    lessonsLearned: { type: String, default: '', maxlength: 1000 },
    nextWeekFocus: { type: String, default: '', maxlength: 1000 },
    completionRate: { type: Number, default: 0, min: 0, max: 1 },
    tasksCompleted: { type: Number, default: 0 },
    tasksPlanned: { type: Number, default: 0 },
  },
  buildSchemaOptions(['user'])
);

reflectionSchema.index({ user: 1, weekStartDate: 1 }, { unique: true });

module.exports = mongoose.model('Reflection', reflectionSchema);
