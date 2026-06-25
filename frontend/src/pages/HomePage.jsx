import { Container, Text, VStack, SimpleGrid } from '@chakra-ui/react';
import React, { useEffect } from 'react'; 
import { Link } from 'react-router-dom';

import { useProductStore } from "../store/product"; 

import ProductCard from "../components/ProductCard"; 

const HomePage = () => {
    const { fetchProducts, products } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);
    console.log("products",products);

    return (
        <Container maxW='container.xl' py={10}>
            <VStack gap={8}>

                <Text
                    fontSize="30"
                    fontWeight="bold"
                    bgGradient="linear(to-r, red.700, yellow.500)"
                    bgClip="text"
                    textAlign="center"
                >
                    Current Products 🚀
                </Text>

                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={10} w="full"> 
                            {products && products
                                .filter(product => product && product._id) 
                                .map((product) => (
                                    <ProductCard key={product._id} product={product} />
                                ))
                            }
                    </SimpleGrid>

                    
                {(!products || products.length === 0) && (
                    <Text fontSize='xl' textAlign="center" fontWeight='bold' color='gray.500'>
                        No products available at the moment. Add or check later{" "}
                        <Link to="/create">
                            <Text as='span' color='yellow.500' _hover={{ textDecoration: 'underline' }}>
                                Create a product
                            </Text>
                        </Link>
                    </Text>
                )}

            </VStack> 
        </Container>
    );
};

export default HomePage;
