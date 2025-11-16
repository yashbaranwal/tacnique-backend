class ApiResponse {
    constructor(statusCode, data, message) {
        if (statusCode < 400) {
            const responseData = data?.toObject ? data.toObject() : data; // Convert if Mongoose document
            return message ? { ...responseData, message } : responseData;
        } else {
            return { statusCode, message, success: false };
        }
    }
}

export { ApiResponse }