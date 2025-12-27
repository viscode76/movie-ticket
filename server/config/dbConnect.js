import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("DB is connected successfully");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default dbConnect;
