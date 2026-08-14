const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');
const ApiError = require('../utils/ApiError');

class UploadService {
  uploadAvatar(userId, buffer) {
    if (!isCloudinaryConfigured) {
      throw ApiError.badRequest(
        'Image uploads are not configured on this server (missing Cloudinary credentials)'
      );
    }

    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'goalflow/avatars',
          public_id: userId,
          overwrite: true,
          resource_type: 'image',
          transformation: [{ width: 512, height: 512, crop: 'fill', gravity: 'face' }],
        },
        (error, result) => {
          if (error) return reject(ApiError.internal('Failed to upload image'));
          resolve(result.secure_url);
        }
      );
      stream.end(buffer);
    });
  }
}

module.exports = new UploadService();
