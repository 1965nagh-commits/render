const createCrudController = require('./createCrudController');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const notificationService = require('../services/AppNotificationService');

const crud = createCrudController(notificationService, 'Notification');

const markAllRead = asyncHandler(async (req, res) => {
  await notificationService.markAllRead(req.user.id);
  const items = await notificationService.list(req.user.id);
  ApiResponse.ok(res, items, 'All notifications marked read');
});

module.exports = { ...crud, markAllRead };
