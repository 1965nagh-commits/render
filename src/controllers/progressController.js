const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const progressService = require('../services/ProgressService');

const summary = asyncHandler(async (req, res) => {
  const snapshot = await progressService.getSummary(req.user.id);
  ApiResponse.ok(res, snapshot, 'Progress summary');
});

module.exports = { summary };
