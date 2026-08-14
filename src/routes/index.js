const { Router } = require('express');
const authenticate = require('../middleware/authenticate');

const authRoutes = require('./authRoutes');
const goalRoutes = require('./goalRoutes');
const categoryRoutes = require('./categoryRoutes');
const milestoneRoutes = require('./milestoneRoutes');
const actionRoutes = require('./actionRoutes');
const routineRoutes = require('./routineRoutes');
const reflectionRoutes = require('./reflectionRoutes');
const notificationPreferenceRoutes = require('./notificationPreferenceRoutes');
const notificationRoutes = require('./notificationRoutes');
const settingsRoutes = require('./settingsRoutes');
const progressRoutes = require('./progressRoutes');

const router = Router();

router.get('/health', (_req, res) => res.json({ success: true, message: 'GoalFlow API is running' }));

router.use('/auth', authRoutes);

// Everything below requires a valid access token.
router.use('/goals', authenticate, goalRoutes);
router.use('/categories', authenticate, categoryRoutes);
router.use('/milestones', authenticate, milestoneRoutes);
router.use('/actions', authenticate, actionRoutes);
router.use('/routines', authenticate, routineRoutes);
router.use('/reflections', authenticate, reflectionRoutes);
router.use('/notification-preferences', authenticate, notificationPreferenceRoutes);
router.use('/notifications', authenticate, notificationRoutes);
router.use('/settings', authenticate, settingsRoutes);
router.use('/progress', authenticate, progressRoutes);

module.exports = router;
