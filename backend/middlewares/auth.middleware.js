const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const asyncErrorHandler = require("../utils/asyncErrorHandler");
const ApiError = require("../utils/apiError");

exports.protect = asyncErrorHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return next(new ApiError("You are not logged in! Please log in to get access.", 401));
  }

  // Verification token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user still exists
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return next(
        new ApiError("The user belonging to this token does no longer exist.", 401)
      );
    }

    // GRANT ACCESS TO PROTECTED ROUTE
    req.user = currentUser;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      return next(new ApiError("Invalid token. Please log in again.", 401));
    }
    if (err.name === 'TokenExpiredError') {
      return next(new ApiError("Your token has expired. Please log in again.", 401));
    }
    return next(err);
  }
});
