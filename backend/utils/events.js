const EventEmitter = require("events");

/**
 * Central Event Bus for cross-service communication.
 * Allows decoupling business logic from side-effects like notifications.
 */
class AppEventEmitter extends EventEmitter {}

module.exports = new AppEventEmitter();
