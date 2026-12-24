
import {
  Mail,
  Download,
  ArrowRight,
  Brain,
  Code,
  Database,
  Sparkles,
  ExternalLink
} from "lucide-react";

import "./App.css";

const skills = [
  "Python", "C", "SQL", "JavaScript", "React",
  "HTML", "CSS", "Machine Learning", "Generative AI",
  "AI Agents", "Azure AI", "Data Analysis",
  "Data Preprocessing", "TensorFlow", "Keras"
];

const projects = [
  {
    title: "ShopEasy E-commerce Store",
    description: "Online shopping web application built using React.",
    tech: "React • JavaScript • CSS",
    icon: "🛒"
  },
  {
    title: "Income & Expense Manager",
    description: "Web application for tracking income and expenses.",
    tech: "Web Development",
    icon: "💰"
  },
  {
    title: "E-commerce Shopping Site",
    description: "Web application developed for online shopping.",
    tech: "HTML • CSS • JavaScript",
    icon: "🛍️"
  },
  {
    title: "Digital Classroom",
    description:
      "Responsive learning platform with student and teacher dashboards, courses, assignments, quizzes, attendance and timetable.",
    tech: "HTML • CSS • JavaScript",
    icon: "🎓"
  },
  {
    title: "Handwritten Digit Recognition",
    description:
      "CNN model that recognizes handwritten digits using the MNIST dataset.",
    tech: "Python • TensorFlow • Keras",
    icon: "🤖"
  }
];

const certifications = [
  "Machine Learning with Python – TechGlobal",
  "Generative AI Literacy – NASSCOM / FutureSkills Prime",
  "AI in Azure & Generative AI – Microsoft Learn",
  "Web Development Training – Corizo",
  "AR/VR Training with Unity – Prathyusha Engineering College"
];

const hackathons = [
  "SheBuilds Chennai × CCL Hack",
  "Code & Challenge 3.0",
  "Code of Thrones: The Rise of Seven Domains",
  "Techathon National Level Hackathon",
  "HACKFEST'26 – Paper Presentation and Design Hackathon"
];

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a className="logo" href="#home">
          Raghavi<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="tag">
            <Sparkles size={16} />
            AI & Data Science Undergraduate
          </div>

          <h1>
            Hi, I'm <span>Raghavi Anthati</span>
          </h1>

          <h2>AI & Data Science Student | Web Developer</h2>

          <p>
            I build web applications and explore Artificial Intelligence,
            Machine Learning and innovative technologies.
            Passionate about turning ideas into practical digital solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowRight size={18} />
            </a>

           <a
  href="/resume.pdf"
  download="Raghavi_Anthati_Resume.pdf"
  className="secondary-btn"
>
  <Download size={18} />
  Download Resume
</a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/raghavianthati"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a href="mailto:raghavianthati@gmail.com">
              <Mail size={20} />
            </a>
          </div>

        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <img
             src="/profile.jpg"
             alt="Raghavi Anthati"
             className="profile-photo"
          />
          </div>

          <div className="floating-card">
            ✨ AI & ML Enthusiast
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about" id="about">
        <div className="section-tag">GET TO KNOW ME</div>

        <h2>
          About <span>Me</span>
        </h2>

        <p>
          I am an Artificial Intelligence and Data Science undergraduate
          at Prathyusha Engineering College, Tiruvallur, Tamil Nadu.
          I enjoy developing web applications and applying Python and
          Machine Learning to practical problems. I have completed
          Machine Learning with Python internship training and explored
          Generative AI, Azure AI, Web Development and AR/VR technologies.
          I have also participated in national-level hackathons.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section className="section" id="skills">
        <div className="section-tag">WHAT I WORK WITH</div>

        <h2>
          My <span>Skills</span>
        </h2>

        <div className="skill-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <Code size={17} />
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section" id="projects">
        <div className="section-tag">MY RECENT WORK</div>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <div className="project-icon">
                {project.icon}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech">
                {project.tech}
              </div>

              <a
                href="https://github.com/raghavianthati"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Profile <ExternalLink size={15} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="section" id="education">
        <div className="section-tag">MY ACADEMIC JOURNEY</div>

        <h2>
          My <span>Education</span>
        </h2>

        <div className="info-card">
          <h3>
            B.Tech – Artificial Intelligence & Data Science
          </h3>

          <p>Prathyusha Engineering College</p>
          <p>Tiruvallur, Tamil Nadu</p>

          <h4>CGPA: 8.19</h4>

          <span>Expected Graduation: 2028</span>
        </div>
      </section>

      {/* INTERNSHIP SECTION */}
      <section className="section">
        <div className="section-tag">PROFESSIONAL DEVELOPMENT</div>

        <h2>
          Internship & <span>Training</span>
        </h2>

        <div className="info-card">
          <Brain size={35} />

          <h3>Machine Learning with Python</h3>

          <p>TechGlobal</p>

          <span>Internship</span>
        </div>
      </section>

      {/* HACKATHONS SECTION */}
      <section className="section">
        <div className="section-tag">LEARNING BY DOING</div>

        <h2>
          Hackathons & <span>Achievements</span>
        </h2>

        <div className="achievement-list">
          {hackathons.map((item) => (
            <div className="achievement" key={item}>
              <Sparkles size={18} />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section className="section">
        <div className="section-tag">CONTINUOUS LEARNING</div>

        <h2>
          My <span>Certifications</span>
        </h2>

        <div className="achievement-list">
          {certifications.map((item) => (
            <div className="achievement" key={item}>
              <Database size={18} />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section" id="contact">
        <div className="section-tag">GET IN TOUCH</div>

        <h2>
          Let's <span>Connect</span>
        </h2>

        <p>
          Interested in collaboration, learning opportunities
          or exciting projects? Feel free to contact me.
        </p>

        <a
          href="mailto:raghavianthati@gmail.com"
          className="primary-btn"
        >
          <Mail size={18} /> Send Me an Email
        </a>

        <div className="contact-details">
          <p>✉ raghavianthati@gmail.com</p>
          <p>📍 Tiruvallur, Tamil Nadu, India</p>
          <p>GitHub: github.com/raghavianthati</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>Designed & Built by Raghavi Anthati</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
