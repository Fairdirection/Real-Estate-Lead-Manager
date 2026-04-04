const formRepository = require("../repositories/form.repository");
const ApiError = require("../utils/apiError");
const eventEmitter = require("../utils/events");

/**
 * Form Service
 * Handles business logic for Lead Forms.
 */
class FormService {
  async createForm(formData) {
    const newForm = await formRepository.create(formData);
    
    // Emit notification event in background
    eventEmitter.emit("form:created", newForm);

    return newForm;
  }

  async getAllForms(filters = {}) {
    const query = this.buildQuery(filters);
    return await formRepository.findAll(query);
  }

  async updateForm(id, formData) {
    const form = await formRepository.update(id, formData);
    if (!form) {
      throw new ApiError("Form not found", 404);
    }
    return form;
  }

  async deleteForm(id) {
    const form = await formRepository.delete(id);
    if (!form) {
      throw new ApiError("Form not found", 404);
    }
    return form;
  }

  buildQuery(filters) {
    const { name, provider, startDate, endDate } = filters;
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

    return query;
  }
}

module.exports = new FormService();
