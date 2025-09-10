import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./images/Logo.png";
import "./styles/Navbar.css";
import Hamburger from "./Hamburger";
import "./styles/App.css";

function Navbar() {

  return (
    <>
<nav className="navbar">
<div className="leftside">
          <Link
                to="/"
                className="nav-links"                
              >
                <img className="Logo" src={Logo}/>   
              </Link>
        </div>
        <div className="centre">
        <div className="navTitle">Benjamin Atkins' Portfolio</div>
        </div>
        <div className="rightside">
            <div className="hamburger">
            <Hamburger />
          </div>
     </div>
   </nav>
</>
);
}


export default Navbar;
