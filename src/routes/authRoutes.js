const { Router } = require('express');
const authController = require('../controllers/authController');
const authenticate = require('../middleware/authenticate');
const upload = require('../middleware/upload');
const validators = require('../validators/authValidators');
const validateRequest = require('../middleware/validateRequest');

const router = Router();

router.post('/register', validators.register, validateRequest, authController.register);
router.post('/login', validators.login, validateRequest, authController.login);
router.post('/refresh', validators.refresh, validateRequest, authController.refresh);
router.post('/forgot-password', validators.forgotPassword, validateRequest, authController.forgotPassword);
router.post('/reset-password', validators.resetPassword, validateRequest, authController.resetPassword);

router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, authController.me);
router.put('/profile', authenticate, validators.updateProfile, validateRequest, authController.updateProfile);
router.post('/profile/avatar', authenticate, upload.single('avatar'), authController.uploadAvatar);
router.put(
  '/change-password',
  authenticate,
  validators.changePassword,
  validateRequest,
  authController.changePassword
);

module.exports = router;
