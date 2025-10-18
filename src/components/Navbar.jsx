import React, { Component } from 'react'
import { useNavigate } from 'react-router-dom';

function Navbar () {

const navigate = useNavigate();

const handleLoginClick = () => {
  navigate('/login');
};

const handleSignupClick = () => {
  navigate('/signup');
};

    return (
      <div>
        <nav className="navbar">

           <div className="logo">
             <img src="images-removebg-preview.png" alt="Cougar Logo" />
           </div>

           <ul>
           <li><a href="/">Home</a></li>
           <li><a href="/products">Products</a></li>
           <li><a href="/pricing">Pricing</a></li>
           <li><a href="/contact">Contact Us</a></li>
           </ul>

           <div className="container">
           {/* <a href="/login" onClick={handleLoginClick}/>
           <a href="/signup" onClick={handleLoginClick}/> */}
           <button onClick={handleLoginClick} className="btn">Log In</button>
           <button onClick={handleSignupClick} className="btn">Sign Up</button>
           </div>

       </nav>
      </div>
    )
  }


export default Navbar
