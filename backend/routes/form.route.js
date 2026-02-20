const express = require("express");
const { createForm, getAllForm, deleteForm, updateForm } = require("../controller/form.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", createForm);
router.get("/", protect, getAllForm);
router.delete("/:id", protect, deleteForm);
router.patch("/:id", protect, updateForm);


module.exports = router;
