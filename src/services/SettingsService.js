const repository = require('../repositories/SettingsRepository');

class SettingsService {
  get(userId) {
    return repository.findOrCreateForUser(userId);
  }

  update(userId, updates) {
    return repository.updateForUser(userId, updates);
  }
}

module.exports = new SettingsService();
