const Settings = require('../models/Settings');

class SettingsRepository {
  async findOrCreateForUser(userId) {
    let doc = await Settings.findOne({ user: userId });
    if (!doc) {
      doc = await Settings.create({ user: userId });
    }
    return doc;
  }

  async updateForUser(userId, updates) {
    return Settings.findOneAndUpdate({ user: userId }, updates, {
      new: true,
      upsert: true,
      runValidators: true,
    });
  }
}

module.exports = new SettingsRepository();
