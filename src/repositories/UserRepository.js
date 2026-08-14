const User = require('../models/User');

class UserRepository {
  findByEmail(email, { withPassword = false } = {}) {
    const query = User.findOne({ email: email.toLowerCase() });
    return withPassword ? query.select('+password') : query;
  }

  findById(id, { withPassword = false } = {}) {
    const query = User.findById(id);
    return withPassword ? query.select('+password') : query;
  }

  create(data) {
    return User.create(data);
  }

  updateById(id, updates) {
    return User.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  }

  findByResetToken(hashedToken) {
    return User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: new Date() },
    }).select('+passwordResetToken +passwordResetExpires');
  }
}

module.exports = new UserRepository();
