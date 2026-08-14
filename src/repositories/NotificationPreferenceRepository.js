const NotificationPreference = require('../models/NotificationPreference');

class NotificationPreferenceRepository {
  async findOrCreateForUser(userId) {
    let doc = await NotificationPreference.findOne({ user: userId });
    if (!doc) {
      doc = await NotificationPreference.create({ user: userId });
    }
    return doc;
  }

  async updateForUser(userId, updates) {
    return NotificationPreference.findOneAndUpdate({ user: userId }, updates, {
      new: true,
      upsert: true,
      runValidators: true,
    });
  }
}

module.exports = new NotificationPreferenceRepository();
