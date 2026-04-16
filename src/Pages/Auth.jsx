import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'
const Auth = () => {
  const[mode,setMode] = useState("login");
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();

  console.log(email, password);
  
  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (mode === "signup") {
    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("User already exists");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful");
    setMode("login");
  } else {
    const validUser = users.find(
      u => u.email === email && u.password === password
    );

    if (validUser) {
      localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("user", email); // store email as username
      // 🔥 THIS is what triggers homepage
      navigate("/home");
      window.location.reload();
    } else {
      alert("Invalid credentials");
    }
  }
};
  return (
    <div className='Page'>
      <div className="authcontainer">
        <div className="auth-container">
          <h1>{mode === "signup" ? "Sign Up" : "Login"}</h1>
          <form className='auth-form' onSubmit={handleSubmit}>
            <div className="form-grp">
              <label className='form-label' htmlFor='email'>Email</label>
              <input id="email" type="email" className='form-input' required   value={email}
  onChange={(e) => setEmail(e.target.value)}/>
            </div>
            <div className="form-grp">
              <label className='form-label' htmlFor='password'>Password</label>
              <input id="password" type="password" className='form-input' required value={password}
  onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <button className='submit-btn' type="submit">{mode === "signup" ? "Sign Up" : "Login"}</button>
          </form>
          <div className="auth-switch">
            {mode==="signup"?(<p>
              Already have an account? {" "}
              <span className='auth-switch-link' onClick={() => setMode("login")}>
                Login</span></p>)
                :(
                  <p>Don't have an account?
                     <span className='auth-switch-link' onClick={() => setMode("signup")}>
                      Sign Up</span></p>)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth
