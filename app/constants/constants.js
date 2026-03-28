// constants.js
module.exports = {
    httpCodes: {
        SUCCESS: 200,
        ERROR: 400,
        BAD_REQUEST: 400,
        SESSION_EXPIRE: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        METHOD_NOT_ALLOWED: 405,
        UNPROCESSABLE_ENTITY: 422,
        SERVER_ERROR: 500,
        SERVICE_UNAVAILABLE: 503
    },
    messages: {
        HTTP_BAD_REQUEST: "Bad request",
        TOKEN_EXPIRE: "Token expired",
        METHOD_NOT_ALLOWED: "Method not allowed",
        MAINTENANCE_MODE: "Service under maintenance"
    }
};
