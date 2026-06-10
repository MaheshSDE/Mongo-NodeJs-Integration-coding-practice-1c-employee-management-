const mongoose = require('mongoose')

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  department: {
    type: String,
    required: true,
  },
  salary: {
    type: Number,
    required: true,
  },
  experience: {
    type: Number,
    required: true,
  },
  position: {
    type: String,
    default: 'Junior',
  },
  joiningDate: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('Employee', employeeSchema)
