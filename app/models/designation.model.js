const mongoose = require('mongoose');
const sql = require("./database.js");


const designationSchema = new mongoose.Schema({
  department_id: { type: Int, required: true },
  department_name: { type: String, required: true },
  name: { type: String, required: true },
  status: { type: int, required: true },
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

const User  = mongoose.model('designations', userSchema);


module.exports = User;