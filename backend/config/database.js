/// Contains the database connection logic for the application. It uses Mongoose to connect to a MongoDB database

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Code '1' means exit with failure, but 0 means success 
  }
};