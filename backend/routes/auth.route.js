const express = require("express");
const { login, logout } = require("../controller/auth.controller");
const { loginValidator } = require("../validators/auth.validator");
const validate = require("../middlewares/validate.middleware");

const router = express.Router();

router.post("/login", loginValidator, validate, login);
router.get("/logout", logout);

module.exports = router;
