const Form = require("../models/form.model");

/**
 * Form Repository
 * Handles all database operations for the Form model.
 */
class FormRepository {
  async create(formData) {
    return await Form.create(formData);
  }

  async findAll(query = {}) {
    return await Form.find(query).sort("-createdAt");
  }

  async findById(id) {
    return await Form.findById(id);
  }

  async update(id, updateData) {
    return await Form.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id) {
    return await Form.findByIdAndDelete(id);
  }
}

module.exports = new FormRepository();
