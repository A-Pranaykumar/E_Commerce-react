import React from 'react'
import { Link } from 'react-router-dom';
import '../App.css'
const Navbar = () => {
  return (
      <nav className="navbar">
        <div className="navbar-container">
            <Link to="/" className="navbar-logo">
                ShopHub
            </Link>
            <div className="nav-links">
                <Link to="/">HOME</Link>
                <Link to="/checkout">CART</Link>
            </div>
            <div className="navbar-auth">
                    <div className="navbar-auth-links">
                        <Link to="/auth">Login</Link>
                        <Link to="/auth">SignUp</Link>
                    </div>
            </div>

        </div>
      </nav>
  )
}

export default Navbar
