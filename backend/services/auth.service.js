const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/user.repository");
const ApiError = require("../utils/apiError");

/**
 * Auth Service
 * Handles business logic for authentication.
 */
class AuthService {
  async login(username, password) {
    const user = await userRepository.findByUsername(username);

    if (!user || user.password !== password) {
      throw new ApiError("Invalid username or password", 401);
    }

    const token = this.generateToken(user._id);

    return { user, token };
  }

  generateToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });
  }

  getLogoutCookieOptions() {
    return {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true,
    };
  }

  getLoginCookieOptions() {
    return {
      expires: new Date(
        Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
    };
  }
}

module.exports = new AuthService();
