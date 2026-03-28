import mongoose from "mongoose";

const ScheduledMessageSchema = new mongoose.Schema({
  message: { type: String, required: true },
  scheduledAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },

   // Foreign key from User collection
    policyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "policys",
      required: true
    }
});

export default mongoose.model("scheduled_message", ScheduledMessageSchema);
