import React, { useState } from 'react';

const GITHUB = 'https://github.com/amanattar14';
const LINKEDIN = 'https://www.linkedin.com/in/amanattar14';
const EMAIL = 'attaraman00@gmail.com';
const PHONE = '9307275607';

const projects = [
  {
    name: 'Velora',
    type: 'CAR RENTAL PLATFORM',
    icon: '🚘',
    description:
      'A full-stack car rental application where customers can explore vehicles, check rental details, book cars and manage their bookings.',
    features: [
      'JWT authentication & role-based access',
      'Car browsing and rental booking',
      'Booking receipts and admin dashboard'
    ],
    tech: [
      'React.js',
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL'
    ],
    liveUrl: 'https://velora-aa.vercel.app',
    githubUrl: 'https://github.com/amanattar14/Velora'
  },
  {
    name: 'FreshNest',
    type: 'GROCERY DELIVERY APPLICATION',
    icon: '🛒',
    description:
      'A grocery shopping platform that lets customers browse products, manage a cart, place orders and view order details.',
    features: [
      'Product browsing and cart management',
      'Checkout and order tracking',
      'Admin product and order management'
    ],
    tech: [
      'React.js',
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL'
    ],
    liveUrl: 'https://freshnest-aa.vercel.app',
    githubUrl: 'https://github.com/amanattar14/FreshNest'
  },
  {
    name: 'SmileCare',
    type: 'DENTAL CLINIC APPLICATION',
    icon: '🦷',
    description:
      'A dental clinic application for patient appointments, doctor workflows, appointment tracking and clinic reporting.',
    features: [
      'Admin, Doctor & Patient roles',
      'Doctor selection and appointment booking',
      'Clinic dashboard and PDF reports'
    ],
    tech: [
      'React.js',
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL'
    ],
    liveUrl: 'https://smile-care-aa.vercel.app',
    githubUrl: 'https://github.com/amanattar14/SmileCare'
  }
];

const skillGroups = [
  {
    title: 'Programming',
    items: ['Java', 'JavaScript', 'SQL', 'HTML5', 'CSS3']
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Responsive UI']
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT']
  },
  {
    title: 'Database & Tools',
    items: ['MySQL', 'Git', 'GitHub', 'Postman', 'VS Code']
  },
  {
    title: 'Core Concepts',
    items: [
      'OOP',
      'CRUD Operations',
      'Authentication',
      'Authorization',
      'Role-Based Access'
    ]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const resumePath = `${process.env.PUBLIC_URL || ''}/Resume.pdf`;

  return (
    <div className="app-shell">

      {/* NAVBAR */}
      <header className="navbar">

        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
        >
          AA<span>.</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(v => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label="Main navigation"
        >
          {[
            ['Home', '#home'],
            ['About', '#about'],
            ['Skills', '#skills'],
            ['Projects', '#projects'],
            ['Education', '#education'],
            ['Contact', '#contact']
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>

      </header>

      <main>

        {/* HERO */}
        <section className="hero section" id="home">

          <div className="hero-copy">

            <div className="availability">
              <i />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Aman <span>Attar.</span>
            </h1>

            <h2>Java Full Stack Developer</h2>

            <p className="hero-description">
              I build full-stack web applications using Java, Spring Boot,
              React.js and MySQL, with a focus on secure REST APIs,
              practical features and clean user experiences.
            </p>

            <div className="hero-actions">

              <a className="button primary" href="#projects">
                Explore Projects <span>↗</span>
              </a>

              <a
                className="button secondary"
                href={resumePath}
                download="Aman-Attar-Resume.pdf"
              >
                Download Resume ↓
              </a>

            </div>

            <div className="social-row">

              <a href={GITHUB} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>

              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>

              <a href={`mailto:${EMAIL}`}>
                Email ↗
              </a>

            </div>

          </div>

          <div className="hero-art">

            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="code-card">

              <div className="code-top">
                <span />
                <span />
                <span />
                <small>aman.attar.dev</small>
              </div>

              <div className="code-body">

                <p><b>const</b> developer = {'{'}</p>

                <p className="indent">
                  name: <em>"Aman Attar"</em>,
                </p>

                <p className="indent">
                  role: <em>"Java Full Stack Developer"</em>,
                </p>

                <p className="indent">
                  frontend: <em>"React.js"</em>,
                </p>

                <p className="indent">
                  backend: <em>"Spring Boot"</em>,
                </p>

                <p className="indent">
                  database: <em>"MySQL"</em>
                </p>

                <p>{'};'}</p>

                <p className="comment">
                  // Turning ideas into applications.
                </p>

              </div>

              <div className="code-tags">
                <span>Java</span>
                <span>React</span>
                <span>Spring Boot</span>
                <span>MySQL</span>
              </div>

            </div>

          </div>

        </section>

        {/* STATS */}
        <section className="stats">

          <div>
            <strong>03</strong>
            <small>FEATURED PROJECTS</small>
          </div>

          <div>
            <strong>Java</strong>
            <small>BACKEND</small>
          </div>

          <div>
            <strong>React</strong>
            <small>FRONTEND</small>
          </div>

          <div>
            <strong>MySQL</strong>
            <small>DATABASE</small>
          </div>

        </section>

        {/* ABOUT */}
        <section className="section content" id="about">

          <div className="section-heading">

            <p className="eyebrow">ABOUT ME</p>

            <h2>
              Building useful things with <span>code.</span>
            </h2>

          </div>

          <div className="about-panel">

            <p>
              I am a BBA (Computer Applications) graduate and aspiring
              Java Full Stack Developer. I enjoy building end-to-end web
              applications, connecting responsive React interfaces with
              Spring Boot REST APIs and relational databases.
            </p>

            <p>
              Through hands-on projects, I have worked on authentication,
              role-based access, CRUD operations, booking workflows,
              order management and PDF reports. I am looking for an
              entry-level opportunity where I can contribute, learn
              and grow as a developer.
            </p>

          </div>

        </section>

        {/* SKILLS */}
        <section className="section content" id="skills">

          <div className="section-heading">

            <p className="eyebrow">MY TOOLKIT</p>

            <h2>
              Technical <span>skills.</span>
            </h2>

            <p className="subheading">
              Technologies and development concepts I work with.
            </p>

          </div>

          <div className="skills-grid">

            {skillGroups.map(group => (

              <article className="skill-card" key={group.title}>

                <h3>{group.title}</h3>

                <div className="skill-tags">

                  {group.items.map(item => (
                    <span key={item}>{item}</span>
                  ))}

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* PROJECTS */}
        <section className="section content" id="projects">

          <div className="section-heading">

            <p className="eyebrow">SELECTED WORK</p>

            <h2>
              Projects I've <span>built.</span>
            </h2>

            <p className="subheading">
              Explore my live applications and source code.
            </p>

          </div>

          <div className="projects-grid">

            {projects.map((project, index) => (

              <article className="project-card" key={project.name}>

                <div className={`project-visual visual-${index}`}>

                  <div className="visual-top">

                    <span>{project.type}</span>

                    <b>0{index + 1}</b>

                  </div>

                  <div className="visual-icon">
                    {project.icon}
                  </div>

                  <div className="visual-title">
                    {project.name}
                  </div>

                  <div className="visual-lines">
                    <i />
                    <i />
                    <i />
                  </div>

                </div>

                <div className="project-content">

                  <p className="project-index">
                    PROJECT / 0{index + 1}
                  </p>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul>

                    {project.features.map(feature => (

                      <li key={feature}>
                        <span>↗</span>
                        {feature}
                      </li>

                    ))}

                  </ul>

                  <div className="tech-list">

                    {project.tech.map(technology => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}

                  </div>

                  {/* PROJECT LINKS */}
                  <div className="project-links">

                    <a
                      className="repo-link live-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Live Demo</span>
                      <span>↗</span>
                    </a>

                    <a
                      className="repo-link source-link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>View Source Code</span>
                      <span>↗</span>
                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* EDUCATION */}
        <section className="section content" id="education">

          <div className="section-heading">

            <p className="eyebrow">MY BACKGROUND</p>

            <h2>
              Education &amp; <span>learning.</span>
            </h2>

          </div>

          <div className="education-list">

            <article>

              <span className="edu-year">
                BACHELOR'S DEGREE
              </span>

              <h3>
                Bachelor of Business Administration (Computer Applications) — BBA (CA)
              </h3>

              <p>
                P.D.E.A. Shankarrao Bhelke of Arts, Commerce &amp; Science
              </p>

            </article>

            <article>

              <span className="edu-year">
                HIGHER SECONDARY
              </span>

              <h3>
                Higher Secondary Certificate (HSC) — 12th Grade
              </h3>

              <p>Purandar College</p>

            </article>

            <article>

              <span className="edu-year">
                SECONDARY
              </span>

              <h3>
                Secondary School Certificate (SSC) — 10th Grade
              </h3>

              <p>Gurukul High School</p>

            </article>

          </div>

        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">

          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Have an opportunity? <span>Let's talk.</span>
          </h2>

          <p className="contact-copy">
            I am interested in entry-level Java Full Stack Developer
            opportunities. Feel free to reach out.
          </p>

          <a className="button primary" href={`mailto:${EMAIL}`}>
            Send me an email ↗
          </a>

          <div className="contact-grid">

            <a href={`mailto:${EMAIL}`}>
              <small>EMAIL</small>
              <strong>{EMAIL}</strong>
            </a>

            <a href={`tel:+91${PHONE}`}>
              <small>PHONE</small>
              <strong>+91 {PHONE}</strong>
            </a>

            <a href={GITHUB} target="_blank" rel="noreferrer">
              <small>GITHUB</small>
              <strong>github.com/amanattar14 ↗</strong>
            </a>

            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <small>LINKEDIN</small>
              <strong>linkedin.com/in/amanattar14 ↗</strong>
            </a>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Designed &amp; built by <strong>Aman Attar</strong>.
        </p>
      </footer>

    </div>
  );
}

export default App;