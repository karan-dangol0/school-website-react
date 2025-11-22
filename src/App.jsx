import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Program from "./components/Program";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


const App = () => {
  
  return <div >
    {/* <Navbar /> */}
    <Hero />
    <Program />
    <About />
    <Gallery />
    <Testimonials />
    <Contact />
   <Footer /> 
  </div>;
};

export default App;
