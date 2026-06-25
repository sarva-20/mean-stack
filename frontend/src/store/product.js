import { create } from "zustand";

export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({ products }),

    // Function to create a new product
    createProduct: async(newProduct) => {
        if(!newProduct.name || !newProduct.price || !newProduct.image) {
            return {success: false, message: "All fields are required."};
        }

        const res = await fetch("/api/products",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        });

        const data = await res.json();

        const productData = data.data || data;
        set((state) => ({ products: [...state.products, data.data] }));
        return {success: true, message: "Product created successfully."};
    },

    // Function to fetch all products
    fetchProducts: async() => {
        const res = await fetch("/api/products");
        const data = await res.json();
        set({ products: data.data });
    }, 

    // Function to delete a product
    deleteProduct: async(pid) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "DELETE"
        });
        const data = await res.json();
        if(!data.success) return {success: false, message: data.message}; 
        set((state) => ({ products: state.products.filter(product => product._id !== pid) }));
        return {success: true, message: "Product deleted successfully."};
    },

    // Function to update an existing product
    updateProduct: async (pid, updatedProduct) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedProduct),
        });
        const data = await res.json();
        if (!data.success) return { success: false, message: data.message };
        
        // Update the state instantly without a page refresh
        set((state) => ({
            products: state.products.map((product) => (product._id === pid ? data.data : product)),
        }));
        return { success: true, message: data.message };
    },
}));
