import React from "react";
import Navbar from "./components/Navbar";
import { HashRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";

function App() {
  return (
    <HashRouter>
  <Navbar />

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects" element={<Projects />} />
  </Routes>
</HashRouter>
  );
}

export default App;