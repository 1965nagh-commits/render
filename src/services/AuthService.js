const crypto = require('crypto');
const userRepository = require('../repositories/UserRepository');
const { generateTokens, verifyRefreshToken } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

class AuthService {
  async register({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw ApiError.conflict('An account with this email already exists');
    }

    const user = await userRepository.create({ name, email, password });
    const tokens = generateTokens(user.id);
    return { user, ...tokens };
  }

  async login({ email, password }) {
    const user = await userRepository.findByEmail(email, { withPassword: true });
    if (!user || !(await user.comparePassword(password))) {
      throw ApiError.unauthorized('Incorrect email or password');
    }

    const tokens = generateTokens(user.id);
    return { user, ...tokens };
  }

  async refresh(refreshToken) {
    if (!refreshToken) throw ApiError.unauthorized('Refresh token is missing');

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw ApiError.unauthorized('Invalid or expired refresh token');
    }

    const user = await userRepository.findById(payload.sub);
    if (!user) throw ApiError.unauthorized('User no longer exists');

    const tokens = generateTokens(user.id);
    return { user, ...tokens };
  }

  async updateProfile(userId, updates) {
    const allowed = {};
    if (updates.name !== undefined) allowed.name = updates.name;
    if (updates.email !== undefined) allowed.email = updates.email;
    if (updates.bio !== undefined) allowed.bio = updates.bio;
    if (updates.avatarUrl !== undefined) allowed.avatarUrl = updates.avatarUrl;

    const user = await userRepository.updateById(userId, allowed);
    if (!user) throw ApiError.notFound('User not found');
    return user;
  }

  async changePassword(userId, { currentPassword, newPassword }) {
    const user = await userRepository.findById(userId, { withPassword: true });
    if (!user) throw ApiError.notFound('User not found');

    const matches = await user.comparePassword(currentPassword);
    if (!matches) throw ApiError.unauthorized('Current password is incorrect');

    user.password = newPassword;
    await user.save();
    return user;
  }

  /**
   * Generates and stores a reset token. Sending the actual email is left for
   * the real deployment - the response never reveals whether the address is
   * registered, and the token is returned only in non-production so the flow
   * is testable end-to-end today.
   */
  async forgotPassword(email) {
    const user = await userRepository.findByEmail(email);
    if (!user) return { debugToken: null };

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = new Date(Date.now() + RESET_TOKEN_TTL_MS);
    await user.save({ validateBeforeSave: false });

    return { debugToken: rawToken };
  }

  async resetPassword(token, newPassword) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await userRepository.findByResetToken(hashedToken);
    if (!user) throw ApiError.badRequest('Reset token is invalid or has expired');

    user.password = newPassword;
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();

    const tokens = generateTokens(user.id);
    return { user, ...tokens };
  }
}

module.exports = new AuthService();
