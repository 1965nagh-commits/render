class ApiResponse {
  static send(res, { statusCode = 200, message = 'Success', data = null } = {}) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  static created(res, data, message = 'Created successfully') {
    return ApiResponse.send(res, { statusCode: 201, message, data });
  }

  static ok(res, data, message = 'Success') {
    return ApiResponse.send(res, { statusCode: 200, message, data });
  }

  static noContent(res, message = 'Deleted successfully') {
    return res.status(200).json({ success: true, message, data: null });
  }
}

module.exports = ApiResponse;
