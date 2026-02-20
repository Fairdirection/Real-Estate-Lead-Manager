const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "user name is required"],
  },
  phone: {
    type: String,
    required: [true, "phone is required"],
  },
  provider: {
    type: String,
    required: [true, "provider is required"],
  },
}, {
  timestamps: true
});

const Form = mongoose.model("Form", formSchema);

module.exports = Form;
