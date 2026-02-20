const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const asyncErrorHandler = require("../utils/asyncErrorHandler");
const ApiError = require("../utils/apiError");
const sendResponse = require("../utils/sendResponse");

exports.login = asyncErrorHandler(async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return next(new ApiError("Please provide username and password", 400));
  }

  const user = await User.findOne({ username });

  if (!user || user.password !== password) {
    return next(new ApiError("Invalid username or password", 401));
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
  };

  res.cookie("token", token, cookieOptions);

  user.password = undefined;

  sendResponse(res, 200, "success", "Logged in successfully", {
    user,
    token,
  });
});

exports.logout = (req, res) => {
  res.cookie("token", "loggedout", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });
  sendResponse(res, 200, "success", "Logged out successfully");
};
