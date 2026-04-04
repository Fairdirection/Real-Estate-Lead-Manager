const formService = require("../services/form.service");
const asyncErrorHandler = require("../utils/asyncErrorHandler");
const sendResponse = require("../utils/sendResponse");

/**
 * Form Controller
 * Handles HTTP requests for Lead Forms.
 */

exports.createForm = asyncErrorHandler(async (req, res) => {
  const { name, phone, provider } = req.body;
  const newForm = await formService.createForm({ name, phone, provider });

  return sendResponse(
    res,
    201,
    "success",
    "Form created successfully",
    newForm
  );
});

exports.getAllForm = asyncErrorHandler(async (req, res) => {
  const { name, provider, startDate, endDate } = req.query;
  const forms = await formService.getAllForms({
    name,
    provider,
    startDate,
    endDate,
  });

  return sendResponse(
    res,
    200,
    "success",
    "Forms fetched successfully",
    forms
  );
});

exports.deleteForm = asyncErrorHandler(async (req, res, next) => {
  const { id } = req.params;
  await formService.deleteForm(id);

  return sendResponse(
    res,
    200,
    "success",
    "Form deleted successfully",
    null
  );
});

exports.updateForm = asyncErrorHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name, phone, provider } = req.body;

  const form = await formService.updateForm(id, { name, phone, provider });

  return sendResponse(
    res,
    200,
    "success",
    "Form updated successfully",
    form
  );
});
