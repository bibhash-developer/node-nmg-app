import mongoose from 'mongoose';

const PolicySchema = new mongoose.Schema({
  policyNumber: String,
  policyType: String,
  startDate: Date,
  endDate: Date,
  status: String,

  // Foreign key from User collection
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
  }
});

const policy = mongoose.model("policys", PolicySchema);

//module.exports = policy;
export default policy;