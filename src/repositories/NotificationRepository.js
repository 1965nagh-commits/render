const BaseRepository = require('./BaseRepository');
const Notification = require('../models/Notification');

class NotificationRepository extends BaseRepository {
  constructor() {
    super(Notification);
  }

  findAllForUser(userId) {
    return this.model.find({ user: userId }).sort({ createdAt: -1 });
  }

  markAllReadForUser(userId) {
    return this.model.updateMany({ user: userId, isRead: false }, { isRead: true });
  }
}

module.exports = new NotificationRepository();
