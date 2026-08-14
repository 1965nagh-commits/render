const BaseService = require('./BaseService');
const notificationRepository = require('../repositories/NotificationRepository');

class AppNotificationService extends BaseService {
  constructor() {
    super(notificationRepository, 'Notification');
  }

  markAllRead(userId) {
    return this.repository.markAllReadForUser(userId);
  }
}

module.exports = new AppNotificationService();
