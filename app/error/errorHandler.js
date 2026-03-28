// errorHandler.js
const { httpCodes, messages } = require("./constants");

function errorHandler(err, req, res, next) {
    // Default values
    let statusCode = httpCodes.SERVER_ERROR;
    let code = httpCodes.SERVER_ERROR;
    let message = err.message || "Something went wrong";

    // Check API route
    if (req.originalUrl.startsWith("/api/")) {
        // Map specific error types
        if (err.name === "NotFoundError") {
            statusCode = httpCodes.NOT_FOUND;
            code = httpCodes.NOT_FOUND;
            message = messages.HTTP_BAD_REQUEST;

        } else if (err.name === "UnauthorizedError") {
            statusCode = httpCodes.SESSION_EXPIRE;
            code = httpCodes.SESSION_EXPIRE;
            message = messages.TOKEN_EXPIRE;

        } else if (err.name === "MethodNotAllowedError") {
            statusCode = httpCodes.METHOD_NOT_ALLOWED;
            code = httpCodes.METHOD_NOT_ALLOWED;
            message = messages.METHOD_NOT_ALLOWED;

        } else if (err.name === "MaintenanceError") {
            statusCode = httpCodes.SERVICE_UNAVAILABLE;
            code = httpCodes.SERVICE_UNAVAILABLE;
            message = err.message || messages.MAINTENANCE_MODE;
        }

        // API JSON response
        return res.status(statusCode).json({
            code,
            message,
            data: {}
        });
    }

    // Non-API route handling (redirect like Laravel's TokenMismatch)
    if (err.name === "TokenMismatchError") {
        return res.redirect("back").flash("error", "The form has expired. Please try again.");
    }

    // Default express error
    res.status(statusCode).json({
        code,
        message
    });
}

module.exports = errorHandler;
