import React, { useState, useEffect } from "react";
import Homepage from "./Homepage";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Project1 from "./Project1";
import Project2 from "./Project2";
import Project3 from "./Project3";
import Project4 from "./Project4";
import Project5 from "./Project5";

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <>
          <Router>
            <Navbar />
            <Routes>
              <Route path="" element={<Homepage />} />
              <Route path="/" element={<Homepage />} />
              <Route path="/p1" element={<Project1 />} />
              <Route path="/p2" element={<Project2 />} />
              <Route path="/p3" element={<Project3 />} />
              <Route path="/p4" element={<Project4 />} />
              <Route path="/p5" element={<Project5 />} />
            </Routes>
            <Footer />
          </Router>
        </>
      </header>
    </div>
  );
}

export default App;
