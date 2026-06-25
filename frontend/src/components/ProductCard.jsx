import { Box, Button, Heading, HStack, IconButton, Image, Input, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { useColorModeValue } from "./ui/color-mode"; // Adjusted path to your generated snippet
import { useProductStore } from "../store/product";
import { toaster } from "./ui/toaster"; // Chakra v3 toaster utility
import { DialogBody, DialogCloseTrigger, DialogContent, DialogFooter, DialogHeader, DialogRoot, DialogTrigger } from "./ui/dialog"; // Chakra v3 replacement for Modals
import { LuPencil, LuTrash2 } from "react-icons/lu"; // Core React Icons included with Chakra v3 vvia lucide

const ProductCard = ({ product }) => {
	const [updatedProduct, setUpdatedProduct] = useState(product);
	const [isDialogOpen, setIsDialogOpen] = useState(false); // Managed local state replacing useDisclosure

	const textColor = useColorModeValue("red.700", "yellow.400");
	const bg = useColorModeValue("white", "gray.800");

	const { deleteProduct, updateProduct } = useProductStore();

	const handleDeleteProduct = async (pid) => {
		const { success, message } = await deleteProduct(pid);
		if (!success) {
			toaster.create({
				title: "Error",
				description: message,
				type: "error",
				duration: 3000,
			});
		} else {
			toaster.create({
				title: "Success",
				description: message,
				type: "success",
				duration: 3000,
			});
		}
	};

	const handleUpdateProduct = async (pid, updatedProduct) => {
		const { success, message } = await updateProduct(pid, updatedProduct);
		setIsDialogOpen(false); // Close the dialogue box
		if (!success) {
			toaster.create({
				title: "Error",
				description: message,
				type: "error",
				duration: 3000,
			});
		} else {
			toaster.create({
				title: "Success",
				description: "Product updated successfully",
				type: "success",
				duration: 3000,
			});
		}
	};

	return (
		<Box
			shadow='lg'
			rounded='lg'
			overflow='hidden'
			transition='all 0.3s'
			_hover={{ transform: "translateY(-5px)", shadow: "xl" }}
			bg={bg}
			borderWidth="1px"
			borderColor="border.muted"
		>
			<Image src={product.image} alt={product.name} h={48} w='full' objectFit='cover' />

			<Box p={4}>
				<Heading as='h3' size='md' mb={2} color="fg.default">
					{product.name}
				</Heading>

				<Text fontWeight='bold' fontSize='xl' color={textColor} mb={4}>
					${product.price}
				</Text>

				<HStack gap={2}>
					{/* Dialog Root container handles the editing popup trigger layout in v3 */}
					<DialogRoot open={isDialogOpen} onOpenChange={(e) => setIsDialogOpen(e.open)}>
						<DialogTrigger asChild>
							<IconButton colorPalette='red' aria-label="Edit product">
								<LuPencil />
							</IconButton>
						</DialogTrigger>

						<DialogContent>
							<DialogHeader>
								<Heading size="md">Update Product</Heading>
							</DialogHeader>
							<DialogCloseTrigger />
							
							<DialogBody>
								<VStack gap={4}>
									<Input
										placeholder='Product Name'
										name='name'
										value={updatedProduct.name}
										onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })}
									/>
									<Input
										placeholder='Price'
										name='price'
										type='number'
										value={updatedProduct.price}
										onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })}
									/>
									<Input
										placeholder='Image URL'
										name='image'
										value={updatedProduct.image}
										onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })}
									/>
								</VStack>
							</DialogBody>

							<DialogFooter>
								<Button variant='ghost' onClick={() => setIsDialogOpen(false)}>
									Cancel
								</Button>
								<Button
									colorPalette='red'
									onClick={() => handleUpdateProduct(product._id, updatedProduct)}
								>
									Update
								</Button>
							</DialogFooter>
						</DialogContent>
					</DialogRoot>

					<IconButton
						onClick={() => handleDeleteProduct(product._id)}
						colorPalette='yellow'
						aria-label="Delete product"
					>
						<LuTrash2 />
					</IconButton>
				</HStack>
			</Box>
		</Box>
	);
};

export default ProductCard;
