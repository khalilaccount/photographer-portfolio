import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
const Home = () => {
  return (
    <div>
      <Hero />
      <Projects />
      <Contact />
    </div>
  );
};

export default Home;
