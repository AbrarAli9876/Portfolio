import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Cloud,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Phone,
  Menu,
  X,
  Server,
  Network,
  ShieldCheck,
  Award,
  GraduationCap,
  MapPin,
} from 'lucide-react'
import './styles.css'

const skills = [
  {
    title: 'Cloud Platforms',
    icon: Cloud,
    items: ['AWS'],
  },
  {
    title: 'Languages',
    icon: Code2,
    items: ['Python',],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Systems',
    icon: Server,
    items: ['Docker', 'Git', 'GitBash'],
  },
  {
    title: 'Cloud Services',
    icon: Cloud,
    items: [
      'Message Queue',
      'Storage Services',
      'Load Balancers',
      'Auto Scaling',
    ],
  },
  {
    title: 'Networking',
    icon: Network,
    items: [
      'Spanning Tree Protocol',
      'VLANs',
      'IP',
      'RIP',
      'DHCP',
      'ARP',
      'NAT',
    ],
  },
  {
    title: 'AI-Assisted Development',
    icon: Code2,
    items: ['GitHub Copilot', 'Claude Code', 'Codex'],
  },
  {
    title: 'Concepts',
    icon: ShieldCheck,
    items: [
      'Migration',
      'High Availability',
      'Scalability',
      'Fault Tolerance',
    ],
  },
]

const projects = [
  {
    title: 'AI-Powered Career Path Recommendation Platform',
    icon: '01',
    description:
      'A personalized career guidance platform designed around AI-powered recommendations and practical learning paths.',
    github:
      'https://github.com/AbrarAli9876/AI-Powered-Career-Path-Recommendation',
    points: [
      'Personalized career guidance using AI',
      'Job-based and skill-based learning roadmaps',
      'AI-powered chatbot for career-related queries',
      'AI resume analysis and mock interview preparation',
      'Real-time job discovery based on skills and interests',
    ],
  },
  {
    title: 'Kanoon AI – Intelligent Legal Assistance Platform',
    icon: '02',
    description:
      'An AI-powered legal assistance and document generation platform with tools for legal queries, analysis, and student support.',
    github:
      'https://github.com/AbrarAli9876/ai-legal-assistant',
    points: [
      'Automated legal document generation',
      'Legal query chatbot and case law summarization',
      'FIR and evidence analysis',
      'Legal notice generation',
      'Law Student Hub with research and learning tools',
    ],
  },
  {
    title: 'FinGuard – Personal Finance Management Platform',
    icon: '03',
    description:
      'A personal finance platform focused on expense tracking, budgeting, savings, analytics, and financial planning.',
    github:
      'https://github.com/AbrarAli9876/Finance-Tracker',
    points: [
      'Expense tracking and monthly budget planning',
      'Savings goals and category-wise budgets',
      'Analytics dashboard with spending insights and alerts',
      'SIP, EMI, FD, and RD calculators',
      'Savings planner for financial goals',
    ],
  },
]

const certifications = [
  {
    title: 'AWS Certified Solutions Architect – Associate',
    description:
      'AWS architecture, networking, storage, security, and high availability.',
    certificate: '/certificates/aws-solutions-architect.pdf',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    description:
      'Cloud fundamentals, AWS services, security, storage, and architecture basics.',
    certificate: '/certificates/aws-cloud-practitioner.pdf',
  },
  {
    title: 'Python Course using AI',
    description:
      'Python fundamentals, programming concepts, and AI-assisted coding techniques.',
    certificate: '/certificates/python-ai.pdf',
  },
  {
    title: 'Docker for the Absolute Beginner',
    description:
      'Containers, Docker images, Docker Compose, storage, network, and Docker Swarm basics.',
    certificate: '/certificates/docker.pdf',
  },
  {
    title: 'Cloud Computing Workshop (7 Days)',
    description:
      'Cloud fundamentals and deployment models.',
    certificate: '/certificates/cloud-workshop.pdf',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
  const handleScroll = () => {
    const sections = [
      'home',
      'about',
      'skills',
      'projects',
      'certifications',
      'education',
      'contact',
    ]

    const scrollPosition =
      window.scrollY + 76 + 120

    let currentSection = 'home'

    for (const sectionId of sections) {
      const section =
        document.getElementById(sectionId)

      if (!section) continue

      const sectionTop = section.offsetTop
      const sectionBottom =
        sectionTop + section.offsetHeight

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionBottom
      ) {
        currentSection = sectionId
      }
    }

    setActive(currentSection)
  }

  handleScroll()

  window.addEventListener(
    'scroll',
    handleScroll,
    { passive: true }
  )

  return () => {
    window.removeEventListener(
      'scroll',
      handleScroll
    )
  }
}, [])

  const go = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: 'smooth' })

    setMenuOpen(false)
  }

  return (
    <div className="site">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* Navigation */}
      <header className="navbar">
        <nav
          className={
            menuOpen
              ? 'nav-links open'
              : 'nav-links'
          }
        >
          {[
            'home',
            'about',
            'skills',
            'projects',
            'certifications',
            'education',
            'contact',
          ].map((id) => (
            <button
              key={id}
              className={
                active === id ? 'active' : ''
              }
              onClick={() => go(id)}
            >
              {id.charAt(0).toUpperCase() +
                id.slice(1)}
            </button>
          ))}
        </nav>

        <button
          className="menu-button"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero section">
          <div className="hero-copy">
          <span className="eyebrow">
        ASPIRING CLOUD ENGINEER
        </span>

        <h1>
         K.S. Abrar Ali Ahmed
        </h1>

            <h2>
                Learning. Building. <span>Growing.</span>
            </h2>

            <p>
              Aspiring AWS Certified Cloud
              Practitioner and Associate Solutions Architect,
              with a strong foundation in cloud
              computing, networking,
              virtualization, and security.
              Committed to building scalable,
              secure, and reliable cloud
              solutions.
            </p>
              <div className="resume-actions">
            <a
             href="/resume.pdf"
          target="_blank"
            rel="noreferrer"
            className="resume-button"
            >
            View Resume
            </a>
            </div>







          </div>

          {/* Profile picture area */}
          <div className="hero-visual">
  <div className="profile-photo-container">
    <img
      src="/profile.png"
      alt="K.S. Abrar Ali Ahmed"
      className="profile-photo"
    />
  </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="section-heading">
            <span>About</span>

            <h2>
              Cloud-focused.{' '}
              <em>Always learning.</em>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-card large">
              <div className="card-icon">
                <Cloud />
              </div>

              <h3>
                Cloud Engineering
              </h3>

              <p>
                Strong foundation in AWS,
                networking, virtualization,
                security, high availability,
                scalability, and fault
                tolerance.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <Code2 />
              </div>

              <h3>
                Problem Solving
              </h3>

              <p>
                Building practical
                applications and learning
                through hands-on projects.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <ShieldCheck />
              </div>

              <h3>
                Security Mindset
              </h3>

              <p>
                Focused on secure, reliable,
                and resilient cloud solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="section-heading">
            <span>Skills</span>

            <h2>
              Tools &{' '}
              <em>technologies.</em>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map(
              ({
                title,
                icon: Icon,
                items,
              }) => (
                <article
                  className="skill-card"
                  key={title}
                >
                  <div className="skill-title">
                    <Icon size={22} />

                    <h3>{title}</h3>
                  </div>

                  <div className="chips">
                    {items.map((item) => (
                      <span key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="section-heading">
            <span>Projects</span>

            <h2>
              Things I've{' '}
              <em>built.</em>
            </h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
  <article
    className="project-card"
    key={project.title}
  >
    <div className="project-top">
      <span className="project-number">
        {project.icon}
      </span>
    </div>

    <h3>{project.title}</h3>

    <p>{project.description}</p>

    <ul>
      {project.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>

    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className="project-github-button"
    >
      <Github size={18} />
      View on GitHub
    </a>
  </article>
))}
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="section">
  <div className="section-label">Certifications</div>

  <h2>
    Learning & <span>training.</span>
  </h2>

  <div className="cert-grid">
    {certifications.map((certification) => (
      <article
        className="cert-card"
        key={certification.title}
      >
        <div className="cert-icon">
          <Award size={22} />
        </div>

        <div className="cert-content">
          <h3>{certification.title}</h3>

          <p>{certification.description}</p>

          <a
            href={certification.certificate}
            target="_blank"
            rel="noreferrer"
            className="certificate-button"
          >
            View Certificate
          </a>
        </div>
      </article>
    ))}
  </div>
</section>

        {/* Education */}
        <section
          id="education"
          className="section"
        >
          <div className="section-heading">
            <span>Education</span>

            <h2>
              Academic{' '}
              <em>background.</em>
            </h2>
          </div>

          <article className="education-card">
            <div className="education-icon">
              <GraduationCap size={34} />
            </div>

            <div>
              <span className="education-label">
                2023 — 2027
              </span>

              <h3>
                Bachelor of Engineering (B.E.)
              </h3>

              <h4>
                Artificial Intelligence and
                Data Science
              </h4>

              <p>
                K S School of Engineering
                and Management
              </p>

              <div className="education-meta">
                <span>
                  Semester VII
                </span>

                <span>
                  CGPA: 8.6 / 10
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Contact */}
        <section
  id="contact"
  className="section contact-section"
>
  <div className="contact-card">
    <div className="contact-heading">
      <span className="eyebrow">
        LET'S CONNECT
      </span>

      <h2>
        Have an opportunity?
      </h2>

      <p>
        I'm open to connecting about cloud
        engineering, projects, and career
        opportunities.
      </p>
    </div>

    <div className="contact-links">

      <a
        href="https://github.com/AbrarAli9876"
        target="_blank"
        rel="noreferrer"
        className="contact-link"
      >
        <Github size={24} />
        <div>
          <span>GitHub</span>
          <small>AbrarAli9876</small>
        </div>
      </a>

      <a
        href="mailto:ksaabrarahmed2021@gmail.com"
        className="contact-link"
      >
        <Mail size={24} />
        <div>
          <span>Email</span>
          <small>
            ksaabrarahmed2021@gmail.com
          </small>
        </div>
      </a>

      <a
        href="tel:+919494013210"
        className="contact-link"
      >
        <Phone size={24} />
        <div>
          <span>Mobile</span>
          <small>
            +91 9494013210
          </small>
        </div>
      </a>

      <a
        href="https://www.linkedin.com/in/abrar-ali-ahmed/"
        target="_blank"
        rel="noreferrer"
        className="contact-link"
      >
        <Linkedin size={24} />
        <div>
          <span>LinkedIn</span>
          <small>
            linkedin.com/in/abraraliahmed
          </small>
        </div>
      </a>

    </div>
  </div>
</section>
      </main>

      {/* Footer */}
      <footer>
        <span>
          © 2026 K.S. Abrar Ali Ahmed
        </span>

        <span>
          Cloud Engineer
        </span>
      </footer>
    </div>
  )
}

export default App