import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home';
import Auth from './Pages/Auth';
import Checkout from './Pages/Checkout';    
import Navbar from './Components/Navbar';
import Product_Details from './Pages/Product_Details';
import CartProvider from './context/CartContext';
const App = () => {
  return (
    <CartProvider>
    <div className='App'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/Products/:id' element={<Product_Details />} />
      </Routes>
    </div>
    </CartProvider>
  )
}

export default App
    