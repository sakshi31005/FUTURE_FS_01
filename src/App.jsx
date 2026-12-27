import { Fragment, useState } from "react";
import "./App.css";

// Wraps text so each letter can light up on hover (styling only)
function Letters({ text }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word" aria-hidden="true">
        {[...word].map((char, j) => (
          <span className="ch" key={j}>
            {char}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}

// Same idea, one word at a time, for paragraphs
function Words({ text }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word hover-word">{word}</span>
    </Fragment>
  ));
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "MediCare HMS",
      category: "Full Stack Web Application",
      description:
        "A hospital management system with patient management, doctor dashboards, appointments, prescriptions and billing.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/sakshi31005/hospital-management-system",
    },
    {
      title: "DevSecure",
      category: "Security Web Application",
      description:
        "A secure web application featuring authentication, encrypted data storage and a browser-based password vault.",
      tech: ["React", "Node.js", "PostgreSQL", "JWT"],
      github: "https://github.com/sakshi31005/DevSecure",
    },
    {
      title: "Personal Portfolio",
      category: "Frontend Development",
      description:
        "A responsive personal portfolio to showcase my skills, projects, education and professional journey.",
      tech: ["React", "JavaScript", "CSS"],
      github: "https://github.com/sakshi31005/FUTURE_FS_01",
    },
  ];

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Git & GitHub",
    "REST APIs",
    "JWT",
    "Responsive Design",
  ];

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          SAKSHI CHOUDHARY
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero section" id="home">
        <div className="hero-signature" aria-hidden="true"></div>

        <div className="hero-content">
          <p className="intro">
            <Words text="HELLO, I'M SAKSHI 👋" />
          </p>

          <h1 aria-label="Building Digital Experiences That Make a Difference.">
            <Letters text="Building Digital" />
            <br />
            <Letters text="Experiences That" />
            <br />
            <span>
              <Letters text="Make a Difference." />
            </span>
          </h1>

          <h2 aria-label="Full Stack Web Developer">
            <Letters text="Full Stack Web Developer" />
          </h2>

          <p className="hero-description">
            I'm a Computer Science Engineering student passionate about creating
            modern, responsive and user-friendly web applications using modern
            technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              Explore My Work →
            </a>

            <a href="#contact" className="btn secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/sakshi31005"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/sakshi-choudhary-096781359"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-circle">S</div>
            <h3>Sakshi</h3>
            <p>Full Stack Developer</p>
            <div className="availability">
              <span></span> Open to Opportunities
            </div>
          </div>
          <div className="floating-badge badge-one">⚛ React</div>
          <div className="floating-badge badge-two">💻 Developer</div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about" id="about">
        <p className="section-label">GET TO KNOW ME</p>
        <h2 className="section-title" aria-label="About Me">
          <Letters text="About" />{" "}
          <span>
            <Letters text="Me" />
          </span>
        </h2>

        <div className="about-content">
          <div className="about-text">
            <h3 aria-label="Passionate About Technology & Development">
              <Letters text="Passionate About Technology & Development" />
            </h3>

            <p>
              <Words text="I'm Sakshi Choudhary, a B.Tech Computer Science Engineering student at Sant Baba Bhag Singh University, graduating in 2027." />
            </p>

            <p>
              <Words text="I enjoy developing full-stack web applications, solving real-world problems and learning new technologies. My experience includes working with React, JavaScript, Node.js and databases." />
            </p>

            <p>
              <Words text="My goal is to become a skilled software developer and build impactful digital solutions." />
            </p>

            <a href="#contact" className="btn primary-btn">
              Let's Connect →
            </a>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <h3>2027</h3>
              <p>Graduation Year</p>
            </div>
            <div className="stat-card">
              <h3>3+</h3>
              <p>Projects</p>
            </div>
            <div className="stat-card">
              <h3>Full Stack</h3>
              <p>Development</p>
            </div>
            <div className="stat-card">
              <h3>8+</h3>
              <p>Technologies</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section skills" id="skills">
        <p className="section-label">MY TECHNICAL EXPERTISE</p>
        <h2 className="section-title" aria-label="Skills & Technologies">
          <Letters text="Skills &" />{" "}
          <span>
            <Letters text="Technologies" />
          </span>
        </h2>

        <p className="section-description">
          Technologies and tools I use to turn ideas into functional web
          applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section projects" id="projects">
        <p className="section-label">WHAT I'VE BUILT</p>
        <h2 className="section-title" aria-label="Featured Projects">
          <Letters text="Featured" />{" "}
          <span>
            <Letters text="Projects" />
          </span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-number">0{index + 1}</div>

              <p className="project-category">{project.category}</p>

              <h3 aria-label={project.title}>
                <Letters text={project.title} />
              </h3>

              <p className="project-description">
                <Words text={project.description} />
              </p>

              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact" id="contact">
        <p className="section-label">GET IN TOUCH</p>

        <h2 className="section-title" aria-label="Let's Work Together">
          <Letters text="Let's Work" />{" "}
          <span>
            <Letters text="Together" />
          </span>
        </h2>

        <p className="section-description">
          Have a project idea or an opportunity? I'd love to hear from you.
        </p>

        <a href="mailto:sakshichoudharyuk@gmail.com" className="btn primary-btn">
          Send Me an Email →
        </a>
        <a
          href="/resume.pdf"
          download="Sakshi_Resume.pdf"
          className="btn secondary-btn resume-btn"
        >
          Download Resume
        </a>
        <div className="contact-links">
          <a
            href="https://github.com/sakshi31005"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/sakshi-choudhary" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 SAKSHI CHOUDHARY All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;