import React from "react";
import {Link} from "react-router-dom";
import "./Navbar.css";
function Navbar(){
    return(
        <nav className="navbar">
      <div className="logo">
        <h1 style={{color: "#000080"}}>LOGO</h1>
      </div>
      <div className="nav-links">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <button className="login-btn" onClick={()=>alert("Getting started...")}>Get Started</button>
      </div>
    </nav>
    );
}
export default Navbar;

