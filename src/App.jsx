import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home';
import Auth from './Pages/Auth';
import Checkout from './Pages/Checkout';    
import Navbar from './Components/Navbar';
const App = () => {
  return (
    <div className='App'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/checkout' element={<Checkout />} />
      </Routes>
    </div>
  )
}

export default App
