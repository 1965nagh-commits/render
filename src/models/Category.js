const mongoose = require('mongoose');
const { baseSchemaOptions } = require('../utils/schemaOptions');

const categorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 40 },
    icon: { type: String, default: 'flag' },
    colorIndex: { type: Number, default: 0 },
    isCustom: { type: Boolean, default: false },
  },
  baseSchemaOptions
);

categorySchema.index({ user: 1, name: 1 }, { unique: true });

module.exports = mongoose.model('Category', categorySchema);
