import { Button, Container, Flex, HStack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";

import { LuSquarePlus } from "react-icons/lu"; 

import { useColorMode } from "./ui/color-mode";

import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Container maxW="1140px" px={4}>
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDirection={{ base: "column", sm: "row" }}
      >
        
        <Text
          fontSize={{ base: "22", sm: "28" }}
          fontWeight="bold"
          textTransform="uppercase"
          textAlign="center"
          bgGradient="to-r"
          gradientFrom="red.700"
          gradientTo="yellow.500"
          bgClip="text"
        >
          <Link to="/">Ungal Vijay Unavagam 🍌</Link>
        </Text>

        
        <HStack gap={2} alignItems="center">
          <Link to="/create">
            <Button colorPalette="red" variant="subtle">
              <LuSquarePlus size={20} />
            </Button>
          </Link>
          <Button onClick={toggleColorMode} colorPalette="yellow" variant="outline">
            {colorMode === "light" ? <IoMoon/> : 
            <LuSun size="20" />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
