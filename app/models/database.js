import mongoose from "mongoose";

const url = "mongodb://localhost:27017/node-nmg-app";

async function connectDB() {
  try {
    await mongoose.connect(url, {
      //useNewUrlParser: true,
      //useUnifiedTopology: true,

       serverSelectionTimeoutMS: 5000,
    });

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}

export default connectDB;