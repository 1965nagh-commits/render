const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const service = require('../services/SettingsService');

const get = asyncHandler(async (req, res) => {
  const settings = await service.get(req.user.id);
  ApiResponse.ok(res, settings, 'Settings');
});

const update = asyncHandler(async (req, res) => {
  const settings = await service.update(req.user.id, req.body);
  ApiResponse.ok(res, settings, 'Settings updated');
});

module.exports = { get, update };
