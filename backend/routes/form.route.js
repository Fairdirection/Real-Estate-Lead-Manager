const express = require("express");
const { createForm, getAllForm, deleteForm, updateForm } = require("../controller/form.controller");
const { protect } = require("../middlewares/auth.middleware");
const { createFormValidator, updateFormValidator, deleteFormValidator } = require("../validators/form.validator");
const validate = require("../middlewares/validate.middleware");

const router = express.Router();

router.post("/", createFormValidator, validate, createForm);
router.get("/", protect, getAllForm);
router.delete("/:id", deleteFormValidator, validate, protect, deleteForm);
router.patch("/:id", updateFormValidator, validate, protect, updateForm);

module.exports = router;
