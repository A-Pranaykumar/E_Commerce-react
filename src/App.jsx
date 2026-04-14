import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home';
import Auth from './Pages/Auth';
import Checkout from './Pages/Checkout';    
import Navbar from './Components/Navbar';
import Product_Details from './Pages/Product_Details';
const App = () => {
  return (
    <div className='App'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/products/:id' element={<Product_Details />} />
      </Routes>
    </div>
  )
}

export default App
    