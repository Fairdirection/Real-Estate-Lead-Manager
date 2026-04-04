const { validationResult } = require("express-validator");
const ApiError = require("../utils/apiError");

/**
 * Middleware to handle express-validator results.
 * If errors exist, it throws an ApiError with validation messages.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  const extractedErrors = errors.array().map((err) => err.msg);
  // Join error messages for consistency with global error handler
  return next(new ApiError(extractedErrors.join(". "), 400));
};

module.exports = validate;
