import React from "react";
import "./Hero.css"; // We'll create this CSS file
import HeroImage from "../assets/hero.jpg";

const Hero = () => {
  return (
    <div className="hero">
      <div className="desc">
        <h1>
          I am John Doe a{" "}
          <span className="animated-text">
            Professional Photographer Based In Seattle
          </span>
        </h1>
        <h3 className="tagline">
          Capturing moments that tell your unique story
        </h3>
        <button className="call-to-action">View My Portfolio</button>
      </div>
      <div className="hero-image">
        <img src={HeroImage} alt="John Doe - Professional Photographer" />
      </div>
    </div>
  );
};

export default Hero;
