import React, { useState, useEffect } from "react";
import "./styles/Homepage.css";
import Author2 from "./images/Author2.jpg";
import Bensquare from "./images/Bensquare.JPG";
import { Link } from "react-router-dom";
import "./styles/App.css";
import { useMediaQuery } from "react-responsive";

function Homepage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isDesktopOrLaptop = useMediaQuery({ query: "(min-width: 1224px)" });
  const isBigScreen = useMediaQuery({ query: "(min-width: 1824px)" });
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  const isPortrait = useMediaQuery({ query: "(orientation: portrait)" });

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
      <div className="myProjSumm">
        <p>Projects include -</p>
        <ol className="projectList">
          <li>A website for the company Tea Cosy</li>
          <li>A website about animals</li>
          <li>A website for Dasmoto</li>
          <li>A website about beating people up</li>
          <li>An app that tells you what a twat you are</li>
        </ol>
      </div>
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
              <Link to="/p1" className="nav-links">
                Tea cosy
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/p2" className="nav-links">
                Animals
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/p3" className="nav-links">
                Dasmoto
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/p4" className="nav-links">
                Beating
              </Link>
            </div>
          </div>
          <div className="selectBlockItem">
            <img className="selectBlockPic" src={Bensquare} />
            <div className="selectBlockButton">
              <Link to="/p5" className="nav-links">
                Twat
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Homepage;
