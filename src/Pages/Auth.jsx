import React from 'react'
import { useState } from 'react';
import '../App.css'
const Auth = () => {
  const[mode,setMode] = useState("login");
  return (
    <div className='Page'>
      <div className="authcontainer">
        <div className="auth-container">
          <h1>{mode === "signup" ? "Sign Up" : "Login"}</h1>
          <form className='auth-form'>
            <div className="form-grp">
              <label className='form-label' htmlFor='email'>Email</label>
              <input id="email" type="email" className='form-input' required/>
            </div>
            <div className="form-grp">
              <label className='form-label' htmlFor='password'>Password</label>
              <input id="password" type="password" className='form-input' required />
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
