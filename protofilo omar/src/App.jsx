import { useState } from "react";
import "./App.css";
import marketImg from "./assets/market.png";
import atnImg from "./assets/attn.png";
const projectsData = [
  {
    id: "pixel-store",
    title: "Pixel Store — AI-Powered E-Commerce",
    image: marketImg,
    shortDesc:
      "Modern React storefront featuring dynamic product search, interactive cart, and a Gemini AI shopping assistant.",
    fullDesc:
      "A responsive e-commerce web application built with React and React Router. Integrated a floating AI Shopping Assistant powered by the Google Gemini REST API that uses live store product data as context to answer customer inquiries and recommend items.",
    techStack: ["React", "JavaScript (ES6+)", "Gemini API", "React Router", "CSS3"],
    features: [
      "AI Shopping Assistant Widget with live product context",
      "Real-time search, filtering, and interactive shopping cart",
      "Production deployment on Vercel with environment variables"
    ],
    liveUrl: "https://pixel-store-five.vercel.app/",
    githubUrl: "https://github.com/om491462-del/Pixel-Store"
  },
  {
    id: "attendance-system",
    title: "Smart QR Attendance System",
    image: atnImg ,
    shortDesc:
      "Web-based student attendance tracking system streamlining lecture check-ins via QR codes.",
    fullDesc:
      "An interactive front-end dashboard designed to digitize university lecture attendance. Enables instructors to manage lecture sessions and track student check-ins smoothly across desktop and mobile devices.",
    techStack: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Git"],
    features: [
      "Streamlined lecture session management and QR check-in flow",
      "Clean, responsive dashboard UI built with reusable components",
      "Organized state management for real-time attendance lists"
    ],
    liveUrl: "https://smart-attendance-system-khaki.vercel.app/",
    githubUrl: "https://github.com/om491462-del/smart-attendance-system"
  }
];

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="portfolio-container">
      <nav className="navbar">
        <span className="logo">Omar.dev</span>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-text">
          <p className="hero-badge">Computer Engineering Student • Alexandria</p>
          <h1>
            Hi, I'm <span className="highlight">Omar Mostafa</span>
          </h1>
          <p className="hero-subtitle">
            Front-End Developer specializing in React, JavaScript (ES6+), and AI/REST API integrations.
            Building fast, responsive web applications.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="/Omar_Mostafa_CV.pdf" download className="btn btn-outline">
              Download CV
            </a>
            <a
              href="https://github.com/om491462-del"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-box">&lt;/&gt;</div>
        </div>
      </header>

      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.id} className="project-card">
              <div className="card-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="card-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="card-body">
                <div>
                  <h3>{project.title}</h3>
                  <p className="card-desc">{project.shortDesc}</p>
                  <div className="tags-container">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="card-buttons">
                  <button
                    className="btn btn-primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    Details
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">Skills & Background</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <h4>Front-End Development</h4>
            <p>React (Hooks & State), JavaScript (ES6+), HTML5, CSS3 (Flexbox & Grid), React Router, Responsive Design</p>
          </div>
          <div className="skill-card">
            <h4>APIs, Tools & Core CS</h4>
            <p>REST APIs, AI API Integration, Axios, Git, GitHub, Vite, Vercel, C++ (OOP & Data Structures), MATLAB</p>
          </div>
          <div className="skill-card">
            <h4>Education & Training</h4>
            <p>B.Sc. in Computer Engineering (GPA 3.6) • Solar Energy Systems Summer Intern</p>
          </div>
        </div>
      </section>

      <footer id="contact" className="footer">
        <h2>Let's Connect</h2>
        <p>Open to Front-End Internships & Part-Time Opportunities. Reach out directly:</p>
        <div className="contact-buttons">
          <a
            href="https://wa.me/201272446443"
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
          >
            WhatsApp
          </a>
          <a
            href="https://github.com/om491462-del"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
          <a href="mailto:om491462@gmail.com" className="btn btn-outline">
            Email Me
          </a>
        </div>
      </footer>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedProject.title}</h2>
              <button className="close-btn" onClick={() => setSelectedProject(null)}>
                ✕
              </button>
            </div>
            <p className="modal-desc">{selectedProject.fullDesc}</p>
            <ul className="features-list">
              {selectedProject.features.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <div className="card-buttons">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Live Demo
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;