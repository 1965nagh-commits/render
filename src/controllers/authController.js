const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const authService = require('../services/AuthService');
const uploadService = require('../services/UploadService');
const env = require('../config/env');

const REFRESH_COOKIE_NAME = 'goalflow_refresh_token';

function setRefreshCookie(res, refreshToken) {
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
}

const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  setRefreshCookie(res, refreshToken);
  ApiResponse.created(res, { user, accessToken, refreshToken }, 'Account created successfully');
});

const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  setRefreshCookie(res, refreshToken);
  ApiResponse.ok(res, { user, accessToken, refreshToken }, 'Logged in successfully');
});

const refresh = asyncHandler(async (req, res) => {
  const token = req.body.refreshToken || req.cookies?.[REFRESH_COOKIE_NAME];
  const { user, accessToken, refreshToken } = await authService.refresh(token);
  setRefreshCookie(res, refreshToken);
  ApiResponse.ok(res, { user, accessToken, refreshToken }, 'Token refreshed');
});

const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(REFRESH_COOKIE_NAME);
  ApiResponse.ok(res, null, 'Logged out successfully');
});

const me = asyncHandler(async (req, res) => {
  ApiResponse.ok(res, req.user, 'Current user');
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await authService.updateProfile(req.user.id, req.body);
  ApiResponse.ok(res, user, 'Profile updated');
});

const changePassword = asyncHandler(async (req, res) => {
  await authService.changePassword(req.user.id, req.body);
  ApiResponse.ok(res, null, 'Password changed successfully');
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { debugToken } = await authService.forgotPassword(req.body.email);
  ApiResponse.ok(
    res,
    env.isProduction ? null : { debugToken },
    'If that email is registered, a reset link has been sent'
  );
});

const uploadAvatar = asyncHandler(async (req, res) => {
  if (!req.file) throw ApiError.badRequest('An image file is required');

  const avatarUrl = await uploadService.uploadAvatar(req.user.id, req.file.buffer);
  const user = await authService.updateProfile(req.user.id, { avatarUrl });
  ApiResponse.ok(res, user, 'Profile photo updated');
});

const resetPassword = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.resetPassword(
    req.body.token,
    req.body.newPassword
  );
  setRefreshCookie(res, refreshToken);
  ApiResponse.ok(res, { user, accessToken, refreshToken }, 'Password reset successfully');
});

module.exports = {
  register,
  login,
  refresh,
  logout,
  me,
  updateProfile,
  uploadAvatar,
  changePassword,
  forgotPassword,
  resetPassword,
};
