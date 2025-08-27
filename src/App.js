import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Navbar from "./component/Navbar";
import Culture from "./pages/culture";

function App() {
  return (
    <>
    <div className="nocopy">
   <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} /> 
      <Route path="/culture" element={<Culture />} />
    </Routes>
    </div>
    </>
  );
}

export default App;
