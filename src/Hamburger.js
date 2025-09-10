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
                Project A
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/about"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Project B
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/author"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Project C
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/traveller"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Project D
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/developer"
                className="nav-links bodyText"
                onClick={toggleBurger}
              >
                Project G
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
