import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Get to know the person behind the lens
        </p>

        <div className="about-content">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80"
              alt="John Doe - Professional Photographer"
            />
            <div className="image-frame"></div>
          </div>

          <div className="about-text">
            <h3>Capturing Life's Beautiful Moments</h3>
            <p>
              With over 8 years of experience in professional photography, I
              specialize in portrait, landscape, and event photography. My
              passion is telling stories through images that evoke emotion and
              capture the essence of the moment.
            </p>

            <p>
              Based in Seattle, I draw inspiration from the beautiful Pacific
              Northwest landscapes and vibrant urban environments. My approach
              combines technical expertise with artistic vision to create
              photographs that you'll cherish for a lifetime.
            </p>

            <div className="skills">
              <h4>Specialties</h4>
              <div className="skill-tags">
                <span className="skill-tag">Portrait Photography</span>
                <span className="skill-tag">Landscape Photography</span>
                <span className="skill-tag">Wedding Photography</span>
                <span className="skill-tag">Commercial Photography</span>
                <span className="skill-tag">Photo Editing</span>
                <span className="skill-tag">Lighting Techniques</span>
              </div>
            </div>

            <div className="stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">8+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>

            <button className="cta-button">Download CV</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
