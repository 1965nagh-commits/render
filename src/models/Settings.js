const mongoose = require('mongoose');
const { buildSchemaOptions } = require('../utils/schemaOptions');
const { THEME_MODE } = require('../constants/enums');

const settingsSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    themeMode: { type: String, enum: THEME_MODE, default: 'system' },
  },
  buildSchemaOptions(['user', 'createdAt', 'updatedAt'])
);

module.exports = mongoose.model('Settings', settingsSchema);
