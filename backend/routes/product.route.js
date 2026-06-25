// Routing file for called from server.js to handle API calls. 
// Routes into the controller functions in product.controller.js

import express from "express";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../controller/product.controller.js";


const router = express.Router();

// API route to get all products
router.get("/", getProducts)

// API route to create a new product
router.post("/", createProduct);

// API route to update an existing product
router.put("/:id", updateProduct);

// API route to delete an existing product
router.delete("/:id", deleteProduct);


export default router;

