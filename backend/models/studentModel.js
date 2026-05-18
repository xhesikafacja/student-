const mongoose = require("mongoose");

const studentSchema = mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  className: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  parentPhone: {
    type: String
  }
});

module.exports = mongoose.model("Student", studentSchema);