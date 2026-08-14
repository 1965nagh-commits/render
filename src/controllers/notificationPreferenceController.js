const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const service = require('../services/NotificationPreferenceService');

const get = asyncHandler(async (req, res) => {
  const preferences = await service.get(req.user.id);
  ApiResponse.ok(res, preferences, 'Notification preferences');
});

const update = asyncHandler(async (req, res) => {
  const preferences = await service.update(req.user.id, req.body);
  ApiResponse.ok(res, preferences, 'Notification preferences updated');
});

module.exports = { get, update };
