import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Addproduct from "./pages/Addproduct";
import ProductDetails from "./pages/ProductDetail";
import Footer from "./Components/Footer";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<Addproduct />} />
            <Route path="/productDetails/:id" element={<ProductDetails />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
};

export default App;