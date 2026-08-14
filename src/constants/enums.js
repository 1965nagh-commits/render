/**
 * String enum values mirror the Dart enums in the Flutter app exactly
 * (json_serializable encodes enums by their `.name`), so these values must
 * stay in sync with lib/shared/models/*.dart.
 */
module.exports = {
  GOAL_STATUS: ['active', 'paused', 'completed', 'archived'],
  GOAL_PRIORITY: ['low', 'medium', 'high'],
  GOAL_FREQUENCY: ['none', 'daily', 'weekdays', 'weekends', 'custom'],

  MILESTONE_STATUS: ['upcoming', 'inProgress', 'completed'],

  ACTION_PRIORITY: ['low', 'medium', 'high'],
  ACTION_STATUS: ['upcoming', 'inProgress', 'completed', 'skipped', 'missed'],
  ACTION_FREQUENCY: ['once', 'daily', 'weekdays', 'weekends', 'custom'],

  ROUTINE_FREQUENCY: ['daily', 'weekdays', 'weekends', 'custom'],

  REFLECTION_MOOD: ['great', 'good', 'okay', 'tough'],

  THEME_MODE: ['system', 'light', 'dark'],

  NOTIFICATION_TYPE: ['reminder', 'achievement', 'streak', 'system'],
};
