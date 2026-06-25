import { Box, Button, Container, Heading, Input, VStack } from "@chakra-ui/react";
import React, { useState } from "react";
import { useColorModeValue } from "../components/ui/color-mode";
import { useProductStore } from "../store/product";
import { toaster } from "../components/ui/toaster"; 

function CreatePage() {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const bgColor = useColorModeValue("white", "gray.800");
  const { createProduct } = useProductStore(); 

  const handleAddProduct = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault(); 
    }

    console.log("Button clicked! Form submission intercepted.");
    console.log("Sending payload to store:", newProduct);

    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      console.warn("Validation failed: Missing field inputs.");
      toaster.create({
        title: "Error",
        description: "Please fill out all fields before submitting.",
        type: "error",
        duration: 3000
      });
      return;
    }

    try {
      const { success, message } = await createProduct(newProduct);
      console.log("Database response received:", { success, message });

      if(!success){
          toaster.create({
              title: "Error",
              description: message,
              type: "error",
              duration: 3000
          });
      } else {
          toaster.create({
              title: "Success",
              description: message,
              type: "success",
              duration: 3000
          });
          setNewProduct({ name: "", price: "", image: "" });
      }
    } catch (error) {
      console.error("Network or runtime crash caught:", error);
    }
  };

  return (
    <Container maxW="md" py={12}>
      <VStack gap={8}>
        <Heading as="h1" size="2xl" textAlign="center" mb={8} color="red.700">
          Create New Product
        </Heading>

        <Box w="full" bg={bgColor} p={6} rounded="lg" shadow="md">
          <form onSubmit={handleAddProduct}>
            <VStack gap={4}>
              <Input
                placeholder="Product Name"
                name="name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
              <Input
                placeholder="Price"
                name="price"
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              />
              <Input
                placeholder="Image URL"
                name="image"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
              />
    
              
              <Button colorPalette="red" type="submit" w="full">
                Add Product
              </Button>
            </VStack>
          </form>
        </Box>
      </VStack>
    </Container>
  );
}

export default CreatePage;
