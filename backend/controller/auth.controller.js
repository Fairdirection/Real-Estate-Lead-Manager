const authService = require("../services/auth.service");
const asyncErrorHandler = require("../utils/asyncErrorHandler");
const sendResponse = require("../utils/sendResponse");

/**
 * Auth Controller
 * Handles HTTP requests for authentication.
 */

exports.login = asyncErrorHandler(async (req, res, next) => {
  const { username, password } = req.body;

  const { user, token } = await authService.login(username, password);

  res.cookie("token", token, authService.getLoginCookieOptions());

  // Remove password from response
  user.password = undefined;

  sendResponse(res, 200, "success", "Logged in successfully", {
    user,
    token,
  });
});

exports.logout = (req, res) => {
  res.cookie("token", "loggedout", authService.getLogoutCookieOptions());
  sendResponse(res, 200, "success", "Logged out successfully");
};
