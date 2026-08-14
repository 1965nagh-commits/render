const repository = require('../repositories/NotificationPreferenceRepository');

class NotificationPreferenceService {
  get(userId) {
    return repository.findOrCreateForUser(userId);
  }

  update(userId, updates) {
    return repository.updateForUser(userId, updates);
  }
}

module.exports = new NotificationPreferenceService();
