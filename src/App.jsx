import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home';
import Auth from './Pages/Auth';
import Checkout from './Pages/Checkout';    
import Navbar from './Components/Navbar';
import Product_Details from './Pages/Product_Details';
import CartProvider from './context/CartContext';
import { useLocation } from 'react-router-dom';
const App = () => {
  const location = useLocation();

// hide navbar on auth page
const hideNavbar = location.pathname === "/";
  return (
    <CartProvider>
    <div className='App'>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path='/' element={<Auth />} />
        <Route path='/home' element={<Home />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/Products/:id' element={<Product_Details />} />
      </Routes>
    </div>
    </CartProvider>
  )
}

export default App
   