const eventEmitter = require("../utils/events");
const emailService = require("../services/email.service.js");
const logger = require("../utils/logger");

/**
 * Notification Listener
 * Subscribes to application-wide events and triggers corresponding notifications.
 */
class NotificationListener {
  constructor() {
    this.registerEvents();
  }

  /**
   * Registers all notification events and their handlers.
   */
  registerEvents() {
    logger.info("Registering Notification Listener events...");

    // Event: New Lead Created
    eventEmitter.on("form:created", async (formData) => {
      logger.info(
        `Form submission detected for ${formData.name}. Triggering notifications...`
      );

      // Trigger Email Notification channel
      try {
        await emailService.sendLeadNotification(formData);
      } catch (error) {
        logger.error(`Email notification error: ${error.message}`);
      }
    });

    // You can add more listeners here easily (e.g., SMS, Discord, Telegram)
  }
}

module.exports = new NotificationListener();
