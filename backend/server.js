import express from "express";
import dotenv from "dotenv";

import path from "path";

import { connectDB } from "./config/database.js";

import productRoutes from "./routes/product.route.js";

dotenv.config();

const app = express();

// Assigning port number from .env file
const PORT = process.env.PORT || 5000

const __dirname = path.resolve(); // To get the current directory path

app.use(express.json()); // Middleware to allow JSON data in request bodies

// Single route, to handle all routes defined in product.route.js
app.use("/api/products", productRoutes);  

// HEALTH CHECK ROUTE FOR DEVELOPMENT MODE to check if backend is running
// app.get("/", (req, res) => {
//   res.status(200).send("Backend API Server is running successfully!");
// });

if(process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  app.get("/*any", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

// Testing using postman desktop application without requiring frontend
//Port number and DB connection
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});