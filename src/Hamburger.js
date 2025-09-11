import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./styles/Hamburger.css";
import "./styles/App.css";

export default function Hamburger() {
  const [openBurgerLinks, setOpenBurgerLinks] = useState(false);

  const toggleBurger = () => {
    setOpenBurgerLinks(!openBurgerLinks);
  };

  return (
    <>
      <div className="menu">
        <div className="hamburger" onClick={toggleBurger}>
          <div className="burger burger1" />
          <div className="burger burger2" />
          <div className="burger burger3" />
        </div>
        <div className="hiddenLinks">
          <ul className={openBurgerLinks ? "nav-menu-active" : "nav-menu"}>
            <li className="nav-item">
              <Link
                to="/"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/p1"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Tea cosy
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/p2"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Animals
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/p3"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Dasmoto
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/p4"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Flowers              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/p5"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Restaurant
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
