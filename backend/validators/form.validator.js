const { body, param } = require("express-validator");

/**
 * Form Validators
 */
exports.createFormValidator = [
  body("name")
    .notEmpty()
    .withMessage("user name is required"),
  body("phone")
    .notEmpty()
    .withMessage("phone is required"),
  body("provider")
    .notEmpty()
    .withMessage("provider is required"),
];

exports.updateFormValidator = [
  param("id").isMongoId().withMessage("Invalid form ID format"),
  body("name")
    .optional()
    .notEmpty()
    .withMessage("user name cannot be empty if provided"),
  body("phone")
    .optional()
    .notEmpty()
    .withMessage("phone cannot be empty if provided"),
  body("provider")
    .optional()
    .notEmpty()
    .withMessage("provider cannot be empty if provided"),
];

exports.deleteFormValidator = [
  param("id").isMongoId().withMessage("Invalid form ID format"),
];
