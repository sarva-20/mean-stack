import Product from '../models/product.model.js';
import mongoose from 'mongoose';

// Controller function to handle routing to the product.route.js file for fetching products
export const getProducts = async (req, res) => {
  try{
    const products = await Product.find({});  
    res.status(200).json({success: true, data: products});
  } catch(error){
    console.log("eroor in fetching products:", error.message);
    res.status(500).json({success:false, message: "Server error"});
  }
};


// Controller function routed to the product.route.js file to handle creation of product
export const createProduct = async (req, res) => {
  const product = req.body; // user body, contains the product data sent from the frontend

  if(!product.name || !product.price || !product.image) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }
  
  const newProduct = new Product(product); // Create a new product instance using the Product model

  try{
    await newProduct.save(); // Save the new product to the database
    res.status(201).json({ success: true, message: "Product created successfully", product: newProduct });
  } catch (error) {
    console.error("Error creating product:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// Controller function routed to the product.route.js file for updating products
export const updateProduct = async (req,res) => {
  const {id} = req.params;

  const product = req.body;

  if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(404).json({success: false, message: "Invalid product"});
  }

  try{
    const updatedProduct = await Product.findByIdAndUpdate(id, product, {new:true}); // Updates the product in the DB and returns updated value
    res.status(200).json({success: true, data: updatedProduct});
  } catch(error){
    res.status(500).json({success: false, message: "Server error"});
  }
};


// Controller function routed to the product.route.js file for deleting products
export const deleteProduct = async (req, res) => {
  const {id} = req.params;
  
    if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(404).json({success: false, message: "Invalid product"});
  }

  try{
    await Product.findByIdAndDelete(id);
    res.status(200).json({success: true, message: "Product deleted"});
  } catch(error){
    console.error("Error deleting product:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
