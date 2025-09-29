const mongoose = require("mongoose");

const ErrorLogs = new mongoose.Schema({
    user_id: { type: String, default: null },
    browser: { type: String, default: null },
    exception_error: { type: String, default: null },
    exception_error_info: { type: String, default: null },
    screenUrl: { type: String, default: null },
}, { timestamps: true });

module.exports = ErrorLogs;