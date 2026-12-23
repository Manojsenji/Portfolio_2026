"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowUp,
  Code2, Github, Linkedin, Mail, Menu, ShieldCheck, Sparkles,
  X, Zap,
} from "lucide-react";

const roles = ["QA Automation Engineer", "SDET", "Playwright Specialist"];
type Project = {
  number: string;
  title: string;
  type?: string;
  image?: string;
  link?: string;
  description?: string;
  tags?: string[];
};
const projects: Project[] = [
  {
    number: "01",
    title: "Pocket Parcel",
    type: "Delivery platform · Web testing",
    //image: "/images/work/PocketParcel.png", link: "https://www.pocketparcel.in/",
    description:
      "End-to-end quality validation for a parcel delivery journey, covering the customer flow from booking through shipment review and payment.",
    tags: ["Playwright", "TypeScript", "Web automation"],
  },
  {
    number: "02",
    title: "Ashurity Healthcare",
    type: "Healthcare · Web application",
    //image: "/images/work/Ashurity1.jpeg", link: "https://www.ashurity.com/",
    description:
      "Tested healthcare monitoring workflows across role-based experiences, including vital alerts, lab requests, pharmacy updates and emergency flows.",
    tags: ["Selenium", "Java", "TestNG", "API testing"],
  },
  {
    number: "03",
    title: "Playwright Automation Framework",
    type: "Framework · Personal engineering work",
    image: "/images/work/playwright-framework.svg",
    link: "https://github.com/Manojsenji/PlayWrightAutomation",
    description:
      "A reusable automation framework exploring Page Object Model, fixtures, BDD, data-driven tests, API setup and CI execution.",
    tags: ["Playwright", "TypeScript", "Cucumber", "Jenkins"],
  },
  {
    number: "04",
    title: "Campus2Community Website",
    type: "Community Platform",
    image: "",
    link: "https://campus2community.org/",
    description:
      "Performed manual testing of the Campus2Community website, validating user journeys, navigation, registration, login, activity exploration, form validation and overall user experience.",
    tags: [
      "Manual Testing",
      "Functional Testing",
      "UI Testing",
      "Regression Testing",
      "Cross-Browser Testing",
    ],
  },
  {
    number: "05",
    title: "MYEDUPORT Application",
    type: "Education · School Management Platform",
    image: "",
    link: "https://myeduport.in/",
    description:
      "Performed manual testing of the MYEDUPORT application, validating key school management workflows and user interactions. Focused on verifying application functionality and the overall user experience across different modules.",
    tags: [
      "Manual Testing",
      "Functional Testing",
      "UI Testing",
      "Regression Testing",
      "Cross-Browser Testing",
      "Defect Reporting",
      "Form Validations",
    ],
  },
  {
    number: "06",
    title: "Pacecom Myportal (Reqer Portal)",
    type: "Enterprise · Internal CRM & HRMS Portal",
    image: "",
    link: "https://myportal.pacecom.co/",
    description:
      "Performed end-to-end manual testing of the Pacecom Myportal (Reqer) internal CRM and HRMS web application across modules including Payslips, Employee & Candidate Profiles, IT Assets, Header Messages, and Daily Reports.",
    tags: [
      "Manual Testing",
      "Functional Testing",
      "UI/UX Testing",
      "Form Validation",
      "Regression Testing",
      "End-to-End Testing",
      "Cross Browser Testing",
      "Defect Reporting",
    ],
  },
];

const skillGroups = [
  { title: "Automation", items: ["Playwright", "Selenium WebDriver", "Appium", "Cross-browser testing"] },
  { title: "Languages", items: ["TypeScript", "JavaScript", "Java"] },
  { title: "API & quality", items: ["Postman", "REST Assured", "Functional testing", "Regression testing"] },
  { title: "Framework & delivery", items: ["POM", "TestNG", "Cucumber BDD", "Jenkins", "Git", "Allure"] },
];

const certifications = [
  {
    name: "Security Testing Essentials for QA Engineers",
    detail:
      "Fundamentals of application security, vulnerability identification, secure testing practices, and integrating security checks into QA workflows.",
    file: "/images/certificates/security-testing-essentials-for-qa-engineers.pdf",
  },
  {
    name: "Playwright JS & TS Automation Testing",
    detail: "Framework development, POM, API testing and CI/CD",
    file: "/images/certificates/Playwright_JS_TS_Automation_Testing_From_Scratch_&_Framework.jpg",
  },
  {
    name: "Appium - Mobile Testing(Android/IOS) from Scratch+Frameworks",
    detail:
      "Learned mobile automation testing using Appium, including test script creation, UI interactions, and framework development for Android and iOS.",
    file: "/images/certificates/Appium.jpg",
  },
  {
    name: "Rest API Testing (Automation) from Scratch-Rest Assured Java",
    detail:
      "Learned REST API automation using Rest Assured and Java, including API requests, response validation, and test framework development.",
    file: "/images/certificates/Rest API Testing (Automation) from Scratch-Rest Assured Java.jpg",
  },
  {
    name: "LambdaTest Product Certified – Automation Testing",
    detail: "Automation testing certification",
    file: "/images/certificates/LAT-66E4PC.png",
  },
  {
    name: "LambdaTest TestNG Certification",
    detail: "TestNG framework and test execution",
    file: "/images/certificates/TNG-4FOHP8.png",
  },
  {
    name: "LambdaTest Product Certified – Manual Testing",
    detail: "Manual testing fundamentals",
    file: "/images/certificates/LMT-Y8QN2H.png",
  },
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((v) => (v + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="site-shell">
        <header className="site-header">
          <a href="#top" className="brand" aria-label="Manoj home">
            <span className="brand-mark">M.</span>
            <span>MANOJ S</span>
          </a>
          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
            {[
              "About",
              "Experience",
              "Work",
              "Skills",
              "Certifications",
              "Contact",
            ].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
            <a
              className="nav-resume"
              href="/resume/Manoj%20S.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume <ArrowUpRight size={15} />
            </a>
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> AVAILABLE FOR QA AUTOMATION /
              SDET OPPORTUNITIES
            </div>
            <p className="hero-intro">
              Hello! I am <span>Manoj S</span>
            </p>
            <h1>
              I make software
              <br />
              <em>work better.</em>
            </h1>
            <div className="role-line">
              <span className="role-prefix">I work as a</span>
              <span className="role-text" key={roleIndex}>
                {roles[roleIndex]}
              </span>
              <span className="role-caret" />
            </div>
            <p className="hero-description">
              I build reliable test automation for web applications and APIs —
              combining thoughtful test design with Playwright, TypeScript, Java
              and Selenium.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="button-quiet"
                href="mailto:manojsreenivas95@gmail.com"
              >
                Let&apos;s talk <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <b>7+</b> years overall experience
              </span>
              <i />{" "}
              <span>
                <b>4+</b> years in QA testing
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-halo" />
            <div className="portrait-frame">
              <Image
                src="/images/home/banner/manoj.jpeg"
                alt="Portrait of Manoj Sreenivas"
                fill
                priority
                sizes="(max-width: 900px) 75vw, 430px"
              />
            </div>
            <div className="float-card float-card-top">
              <span className="float-icon">
                <ShieldCheck size={18} />
              </span>
              <span>
                <b>Quality first</b>
                <small>Reliable releases</small>
              </span>
            </div>
            <div className="float-card float-card-bottom">
              <span className="pulse-dot" />
              <span>
                <b>Automation mindset</b>
                <small>Web · API · CI/CD</small>
              </span>
            </div>
            <div className="hero-index">QA / 2026</div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
        </section>

        <div className="ticker" aria-label="Areas of focus">
          <div className="ticker-track">
            {[
              "PLAYWRIGHT",
              "TEST AUTOMATION",
              "API QUALITY",
              "SELENIUM",
              "CONTINUOUS TESTING",
              "PLAYWRIGHT",
              "TEST AUTOMATION",
              "API QUALITY",
              "SELENIUM",
              "CONTINUOUS TESTING",
            ].map((t, i) => (
              <span key={i}>
                {t}
                <b>✳</b>
              </span>
            ))}
          </div>
        </div>

        <section className="section about-section" id="about">
          <div className="section-kicker">
            <span>01 / ABOUT</span>
            <span>THE PERSON BEHIND THE TESTS</span>
          </div>
          <div className="about-grid">
            <h2>
              Curious by nature.
              <br />
              <em>Quality by design.</em>
            </h2>
            <div className="about-content">
              <p className="lead">
                I&apos;m a QA Automation Engineer who enjoys turning complex
                user journeys into clear, dependable tests.
              </p>
              <p>
                My experience spans manual and automation testing across
                healthcare, delivery and enterprise applications. I focus on
                maintainable automation, useful test coverage, clear defect
                communication and working closely with developers in Agile
                teams.
              </p>
              <p>
                My current focus is Playwright with TypeScript and JavaScript,
                while bringing hands-on experience with Selenium, Java, Appium
                and API testing.
              </p>
              <a
                className="text-link"
                href="#about"
                target="_blank"
                rel="noreferrer"
              >
                More about my experience <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="stats-row">
            <div>
              <strong>
                07<span>+</span>
              </strong>
              <small>Years overall experience</small>
            </div>
            <div>
              <strong>
                04<span>+</span>
              </strong>
              <small>Years in QA & automation</small>
            </div>
            <div>
              <strong>
                Web<span> / </span>API
              </strong>
              <small>Testing focus</small>
            </div>
            <div>
              <strong>Agile</strong>
              <small>Collaborative delivery</small>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-kicker">
            <span>02 / EXPERIENCE</span>
            <span>WHERE I&apos;VE MADE AN IMPACT</span>
          </div>
          <div className="experience-heading">
            <h2>
              Building quality
              <br />
              <em>into every release.</em>
            </h2>
            <p>
              From hands-on QA to leading quality-focused project teams, I bring
              a practical, collaborative approach to delivery.
            </p>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-date">2022 — PRESENT</div>
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-body">
                <div className="timeline-top">
                  <div>
                    <h3>QA Automation & Manual Engineer</h3>
                    <p className="company">Pacecom Technologies Pvt. Ltd.</p>
                  </div>
                  <span className="work-type">FULL TIME</span>
                </div>
                <p>
                  Designing and executing manual and automated tests, validating
                  web and API workflows, developing automation scripts with
                  Selenium and Playwright, and collaborating with developers and
                  product stakeholders in Agile delivery.
                </p>
                <div className="tag-row">
                  <span>Playwright</span>
                  <span>Selenium</span>
                  <span>Java</span>
                  <span>API testing</span>
                </div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2018 — 2022</div>
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-body">
                <div className="timeline-top">
                  <div>
                    <h3>Data Annotation · Quality · Project Lead</h3>
                    <p className="company">Pacecom Technologies Pvt. Ltd.</p>
                  </div>
                  <span className="work-type">FULL TIME</span>
                </div>
                <p>
                  Progressed through annotation, quality checking and team
                  leadership responsibilities. Coordinated annotators and
                  reviewers, supported project delivery, maintained quality
                  standards and worked with teams to meet client requirements.
                </p>
                <div className="tag-row">
                  <span>Quality review</span>
                  <span>Team coordination</span>
                  <span>Process improvement</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-kicker">
            <span>03 / SELECTED WORK</span>
            <span>REAL PRODUCTS · PRACTICAL TESTING</span>
          </div>
          <div className="work-heading">
            <h2>
              Testing that makes
              <br />
              <em>a difference.</em>
            </h2>
            <p>
              A selection of products and automation work connected to my QA
              journey.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                {/* Project image */}
                {project.image && (
                  <div className="project-image">
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                    />
                  </div>
                )}

                {/* Project information */}
                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.number} / CASE STUDY</span>
                    {project.type && <span>{project.type}</span>}
                  </div>

                  <h3>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        {project.title}
                        <ArrowUpRight size={18} />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  {project.description && <p>{project.description}</p>}

                  {project.tags && project.tags.length > 0 && (
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">
            <span>04 / TOOLKIT</span>
            <span>TOOLS I WORK WITH</span>
          </div>
          <div className="skills-layout">
            <div>
              <h2>
                A practical
                <br />
                <em>QA toolkit.</em>
              </h2>
              <p className="skills-intro">
                The right tool for the right layer of testing. I focus on
                building maintainable checks that support faster feedback and
                dependable releases.
              </p>
              <div className="tool-orbit">
                <div className="orbit-ring ring-a" />
                <div className="orbit-ring ring-b" />
                <div className="orbit-core">
                  <Code2 size={31} />
                  <span>QUALITY</span>
                </div>
                <span className="orbit-chip chip-playwright">Playwright</span>
                <span className="orbit-chip chip-java">Java</span>
                <span className="orbit-chip chip-api">API</span>
                <span className="orbit-chip chip-ci">CI/CD</span>
              </div>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group, i) => (
                <div className="skill-group" key={group.title}>
                  <div className="skill-group-number">0{i + 1}</div>
                  <div>
                    <h3>{group.title}</h3>
                    <div className="skill-pills">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section" id="certifications">
          <div className="education-card">
            <div className="section-kicker">
              <span>05 / EDUCATION</span>
              <span>FOUNDATION</span>
            </div>
            <div className="education-content">
              <div>
                <span className="education-year">2016</span>
                <h2>
                  B.Tech — Electronics &<br />
                  <em>Communication Engineering</em>
                </h2>
                <p>
                  Sreenivasa Institute of Technology and Management Studies ·
                  JNTU Anantapur
                </p>
              </div>
              <div className="education-icon">
                <Zap size={34} />
              </div>
            </div>
          </div>
          <div className="certs-block">
            <div className="section-kicker">
              <span>CONTINUOUS LEARNING</span>
              <span>CERTIFICATIONS</span>
            </div>
            <div className="cert-list cert-scroll">
              {certifications.map((cert, i) => (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-row"
                  key={cert.name}
                >
                  <span className="cert-number">0{i + 1}</span>
                  <span className="cert-copy">
                    <b>{cert.name}</b>
                    <small>{cert.detail}</small>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="section-kicker">
            <span>06 / CONTACT</span>
            <span>LET&apos;S CONNECT</span>
          </div>
          <div className="contact-content">
            <p className="contact-overline">
              <Sparkles size={15} /> OPEN TO MEANINGFUL OPPORTUNITIES
            </p>
            <h2>
              Let&apos;s build
              <br />
              <em>better quality.</em>
            </h2>
            <p className="contact-copy">
              Looking for a QA Automation Engineer who cares about the details
              and the bigger picture? I&apos;d be happy to connect.
            </p>
            <a className="contact-cta" href="mailto:manojsreenivas95@gmail.com">
              Start a conversation <ArrowUpRight size={20} />
            </a>
          </div>
          <div className="contact-bottom">
            <a href="mailto:manojsreenivas95@gmail.com">
              <Mail size={16} /> manojsreenivas95@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/manojsenji"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href="https://github.com/Manojsenji"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub
            </a>
            <span>Bengaluru, India</span>
          </div>
        </section>

        <footer className="site-footer">
          <a href="#top" className="footer-brand">
            M.
          </a>
          <span>Designed with intention. Tested with care.</span>
          <a href="#top">
            BACK TO TOP <ArrowUp size={14} />
          </a>
          <small>© {new Date().getFullYear()} Manoj Sreenivas</small>
        </footer>
      </div>
    </main>
  );
}
