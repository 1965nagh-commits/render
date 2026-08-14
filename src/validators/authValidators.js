const { body } = require('express-validator');

const register = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 80 }),
  body('email').trim().isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const login = [
  body('email').trim().isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const updateProfile = [
  body('name').optional().trim().isLength({ min: 1, max: 80 }),
  body('email').optional().trim().isEmail().normalizeEmail(),
  body('bio').optional().isString().isLength({ max: 280 }),
  body('avatarUrl').optional({ nullable: true }).isString(),
];

const changePassword = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
];

const forgotPassword = [body('email').trim().isEmail().withMessage('Enter a valid email').normalizeEmail()];

const resetPassword = [
  body('token').notEmpty().withMessage('Reset token is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const refresh = [body('refreshToken').notEmpty().withMessage('Refresh token is required')];

module.exports = { register, login, updateProfile, changePassword, forgotPassword, resetPassword, refresh };
