import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const Navbar = () => {

  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setIsLoggedIn(false); // update UI
    navigate("/");
  };

  // 👇 Listen for changes when page reloads or mounts
  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/home" className="navbar-logo">
          ShopHub
        </Link>

        <div className="nav-links">
          <Link to="/home">HOME</Link>
          <Link to="/checkout">CART</Link>
        </div>

        {isLoggedIn ? (
          <>
            <span>Hi, {user}</span>
            <button  className="logout-btn"    onClick={handleLogout}  >Logout</button>
          </>
        ) : (
          <>
            <button  className="auth-btn" onClick={() => navigate("/")}>Login</button>
            <button  className="auth-btn" onClick={() => navigate("/")}>SignUp</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;