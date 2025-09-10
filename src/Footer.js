import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./images/Logo.png";

import "./styles/Footer.css";
import "./styles/App.css";

function Footer() {
  return (
    <>
      <nav className="footer">
        <div className="footerLeft">
          <div className="footerTitle">Benjamin Atkins' Portfolio</div>
        </div>
        <div className="footerCentre"></div>
               
      </nav>
    </>
  );
}

export default Footer;