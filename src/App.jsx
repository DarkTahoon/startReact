import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Portofolio from './components/Portofolio';
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Portofolio />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
