const { body } = require("express-validator");

/**
 * Auth Validators
 */
exports.loginValidator = [
  body("username")
    .notEmpty()
    .withMessage("Please provide username"),
  body("password")
    .notEmpty()
    .withMessage("Please provide password"),
];
