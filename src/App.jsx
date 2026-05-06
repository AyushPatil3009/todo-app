import { useState, createContext } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './App.css'
import Header from './components/Header';
import Scooter from './components/Scooter';
import Footer from './components/Footer';
import PageContainer from './components/PageContainer';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import ProductDetails from './pages/ProductDetails';
import ListingPage from './pages/ListingPage';



export const CartContext = createContext();

function App() {
  // 2. THE GLOBAL MEMORY: This holds the actual cart count
  // const [cartCount, setCartCount] = useState(0);

  // 3. THE ACTION: A function that increases the cart count
  // const addToCart = () => { setCartCount(cartCount + 1);};

  // 1. State is now an Array of objects, not a number!
    const [cartItems, setCartItems] = useState([]);

    // 2. We pass the 'product' object into the function
    const addToCart = (product) => {
        setCartItems([...cartItems, product]);
    };

    // 3. We calculate the cart count based on how many items are in the array
    const cartCount = cartItems.length;

  return (
      <CartContext.Provider value={{ cartItems, cartCount, addToCart }}>
      <BrowserRouter>
        {/* 4. Pass the NUMBER down to the Header so it can display it if you use props */}
        <Header/>
        <Routes>
          {/* 5. Pass the FUNCTION down to the pages so their buttons can trigger it,if we use props */}
          <Route path="/" element={<HomePage/>} />
          <Route path="/search" element={<SearchPage/>} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/listing" element={<ListingPage/>}/>
        </Routes>
        <Scooter/>
        <Footer/>
        <Toaster/>
      </BrowserRouter>
      </CartContext.Provider>
  )
};

export default App;
