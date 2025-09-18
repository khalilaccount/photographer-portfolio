import React, { useState, useEffect } from "react";
import "./Projects.css";

const Projects = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sample project data - replace with your actual images
  const projects = [
    {
      id: 1,
      title: "Urban Landscapes",
      description: "Cityscapes and architectural photography",
      image:
        "https://images.unsplash.com/photo-1720884413532-59289875c3e1?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      title: "Portrait Series",
      description: "Professional portrait photography",
      image:
        "https://plus.unsplash.com/premium_photo-1669357657874-34944fa0be68?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      title: "Nature & Wildlife",
      description: "Capturing the beauty of the natural world",
      image:
        "https://images.unsplash.com/photo-1586810724476-c294fb7ac01b?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      title: "Wedding Stories",
      description: "Documenting special moments of love",
      image:
        "https://images.unsplash.com/photo-1709884732294-90379fee354c?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      title: "Product Photography",
      description: "Showcasing products in their best light",
      image:
        "https://images.unsplash.com/photo-1561816544-21ecbffa09a3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [projects.length]);

  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prevSlide) => (prevSlide - 1 + projects.length) % projects.length
    );
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="section-title">Latest Projects</h2>
        <p className="section-subtitle">
          A selection of my recent photography work
        </p>

        <div className="slider-container">
          <div className="slider">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`slide ${index === currentSlide ? "active" : ""}`}
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                <div className="slide-image">
                  <img src={project.image} alt={project.title} />
                  <div className="slide-overlay">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <button className="view-project-btn">View Project</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="slider-nav prev" onClick={prevSlide}>
            &#10094;
          </button>
          <button className="slider-nav next" onClick={nextSlide}>
            &#10095;
          </button>

          <div className="slider-dots">
            {projects.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentSlide ? "active" : ""}`}
                onClick={() => goToSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
