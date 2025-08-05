import Header from "./components/Header";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import ProductList from "./pages/ProductList";
import { useState } from "react";


function App() {
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

    const handleGlobalSearchChange = (term) => {
        setGlobalSearchTerm(term);
    };

  return (
    <Router>
      <Header onSearchChange={handleGlobalSearchChange} currentSearchTerm={globalSearchTerm} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:category" element={<ProductList searchTerm={globalSearchTerm} />} />
        <Route path="/:category/:subMenu" element={<ProductList searchTerm={globalSearchTerm} />} />
        <Route path="/:category/:subMenu/:subItem" element={<ProductList searchTerm={globalSearchTerm} />} />
      </Routes>
      <Footer />
    </Router>
     
  );
}

export default App;