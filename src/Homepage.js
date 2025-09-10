import React, { useState, useEffect } from "react";
import "./styles/Homepage.css";
import Author2 from "./images/Author2.jpg";
import Bensquare from "./images/Bensquare.JPG";
import { Link } from "react-router-dom";
import "./styles/App.css";

function Homepage() {
  const welcomeText = (
    <div className="welcomeText bodyText">
      <div className="welcomeTitle bodyTitle">Welcome</div>
      <p>
        Hello, and thank you for visiting. My name is Ben Atkins; a software
        engineer in training, and this is my initial portfolio of project work
        that I am putting together for my studies.
      </p>
      <p>
        You can access each individual project from either the hamburger menu up
        on the top right, or via the links below. I hope you enjoy them.
      </p>
      <p>Thanks again for visiting.</p>
    </div>
  );

  return (
    <>
      <div className="home">
        <div className="block">
          <div className="welcomeLeft blockLeft">
            <img className="welcomePic" src={Author2} />
          </div>
          <div className="welcomeRight blockRight">
            <div>{welcomeText}</div>
          </div>
        </div>

        <div className="selectBlock block bodyText">
          <div className="selectBlockItem ">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/about" className="nav-links">
                Project 1
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/author" className="nav-links">
                Project 2
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/traveller" className="nav-links">
                Project 3
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/developer" className="nav-links">
                Project 4
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/hobbies" className="nav-links">
                Project 5
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Homepage;
