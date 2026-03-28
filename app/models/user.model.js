import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  username: { type: String, required: true },
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

const User  = mongoose.model('users', userSchema);

export default User;