import { Box } from "@chakra-ui/react";
import { Route, Routes } from 'react-router-dom';

import CreatePage from "./pages/CreatePage";
import HomePage from "./pages/HomePage";

import Navbar from "./components/Navbar";
import { useColorMode, useColorModeValue } from "./components/ui/color-mode";
import { Toaster } from "./components/ui/toaster"; 

function App() {
  
  // ✅ STABLE COMBINED BACKGROUND DEFINITION FOR CHAKRA V3
  // This layout combines the background tint and the direct TVK wallpaper link into a single property string
  const customBackground = useColorModeValue(
    "red.50", 
    "linear-gradient(to bottom, rgba(15, 12, 12, 0.40), rgba(20, 10, 10, 0.45)), url('https://peakpx.com')"
  );

  return (
    <Box 
      minH={"100vh"} 
      background={customBackground} // ✅ FIXED: Uses the unified shorthand property to prevent solid color overrides
      backgroundSize="cover"
      backgroundPosition="center"
      backgroundAttachment="fixed"
      backgroundRepeat="no-repeat"
    >
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePage />} /> 
      </Routes>

      <Toaster />
    </Box>
  );
}

export default App;
