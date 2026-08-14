const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { baseSchemaOptions } = require('../utils/schemaOptions');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[\w.\-+]+@[\w-]+\.[\w.\-]+$/, 'Invalid email address'],
    },
    password: { type: String, required: true, minlength: 6, select: false },
    avatarUrl: { type: String, default: null },
    bio: { type: String, default: '', maxlength: 280 },
    timezone: { type: String, default: 'UTC' },
    passwordResetToken: { type: String, select: false, default: null },
    passwordResetExpires: { type: Date, select: false, default: null },
  },
  baseSchemaOptions
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.set('toJSON', {
  virtuals: true,
  transform(_doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    delete ret.password;
    delete ret.passwordResetToken;
    delete ret.passwordResetExpires;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
