import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductContainer from './components/ProductContainer';
import ProductDetail from './components/ProductDetail';
import CartPage from './components/CartPage';
import Navbar from './components/Navbar';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';


const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-200 to-yellow-200">
      <Router>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={<ProductContainer cart={cart} setCart={setCart} />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetail cart={cart} setCart={setCart} />}
          />
          <Route
            path="/cart"
            element={<CartPage cart={cart} setCart={setCart} />}
          />
          <Route
            path="/about"
            element={<About cart={cart} setCart={setCart} />}
          />
          <Route
            path="/blog"
            element={<Blog cart={cart} setCart={setCart} />}
          />
          <Route
            path="/contact"
            element={<Contact cart={cart} setCart={setCart} />}
          />
        </Routes>
      </Router>
    </div>
  );
};

export default App;