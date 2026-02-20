const sendResponse = require("../utils/sendResponse");
const asyncErrorHandler = require("../utils/asyncErrorHandler");
const Form = require("../models/form.model");

exports.createForm = asyncErrorHandler(async (req, res) => {
  const { name, phone, provider } = req.body;

  const newForm = await Form.create({
    name,
    phone,
    provider,
  });

  return sendResponse(res, 201, "success", "Form created successfully", newForm);
});

exports.getAllForm = asyncErrorHandler(async (req, res) => {
  const { name, provider, startDate, endDate } = req.query;
  let query = {};

  if (name) {
    query.name = { $regex: name, $options: "i" };
  }

  if (provider) {
    query.provider = { $regex: provider, $options: "i" };
  }

  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) {
      query.createdAt.$gte = new Date(startDate);
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.createdAt.$lte = end;
    }
  }

  const forms = await Form.find(query).sort("-createdAt");
  return sendResponse(res, 200, "success", "Forms fetched successfully", forms);
});

exports.deleteForm = asyncErrorHandler(async (req, res, next) => {
  const { id } = req.params;
  const form = await Form.findByIdAndDelete(id);

  if (!form) {
    const ApiError = require("../utils/apiError");
    return next(new ApiError("Form not found", 404));
  }

  return sendResponse(res, 200, "success", "Form deleted successfully", null);
});

exports.updateForm = asyncErrorHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name, phone, provider } = req.body;

  const form = await Form.findByIdAndUpdate(
    id,
    { name, phone, provider },
    { new: true, runValidators: true }
  );

  if (!form) {
    const ApiError = require("../utils/apiError");
    return next(new ApiError("Form not found", 404));
  }

  return sendResponse(res, 200, "success", "Form updated successfully", form);
});
