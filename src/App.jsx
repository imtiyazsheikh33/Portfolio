import React from "react";
import { useState } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Instagram, Moon, Sun, Menu, X,
  Download, Code2, Sparkles, Send, CheckCircle2, MapPin, Phone
} from "lucide-react";
import { SiTelegram } from 'react-icons/si';
import sihLogo from './sih-logo.jpg';

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

// PROFILE PHOTO: add your image at client/public/profile.jpg or change this URL.
const PROFILE_IMAGE = "/profile.jpg";

// Skill categories. Add a custom icon URL in each skill object's icon property.
const skillCategories = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML5", icon: "./skill-icon/html.png" },
      { name: "CSS3", icon: "./skill-icon/css-3.png" },
      { name: "JavaScript", icon: "./skill-icon/java-script.png" },
      { name: "React.js", icon: "./skill-icon/react.png" },
      { name: "Tailwind CSS", icon: "./skill-icon/tailwind-css.png" },
      { name: "Bootstrap", icon: "./skill-icon/bootstrap.png" },
      // { name: "Material UI", icon: "" },
      // { name: "Redux", icon: "" }
    ]
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", icon: "./skill-icon/nodejs.png" },
      { name: "Express.js", icon: "./skill-icon/expressjs.png" },
      // { name: "Python", icon: "" },
      // { name: "Firebase", icon: "" }
    ]
  },
  {
    name: "Programming Languages",
    skills: [
      { name: "C", icon: "./skill-icon/c.png" },
      { name: "C++", icon: "./skill-icon/cpp.png" },
      { name: "Java", icon: "./skill-icon/java.png" },
      { name: "Python", icon: "./skill-icon/python.png" },
      { name: "JavaScript", icon: "./skill-icon/java-script.png" }
       
    ]
  },
  {
    name: "Database",
    skills: [
      { name: "MongoDB", icon: "./skill-icon/mongoDB.png" },
      { name: "MySQL", icon: "./skill-icon/mysql.png" }
    ]
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: "./skill-icon/git.png" },
      { name: "GitHub", icon: "./skill-icon/git-hub.png" },
      { name: "VS Code", icon: "./skill-icon/vs-code.png" }
    ]
  }
];

// Add your own PDF files to client/public/certificates and update these paths.
const certifications = [
    
  {
    title: "C & C++ Programming Language Certification",
    issuer: "Itronix Solutions",
    date: "07 March 2026",
    image: "/iso-logo.avif",
    file: "/certificates/c&cpp-certification.pdf"
  },


  { title: "C++ Essentials 1", 
    issuer: "Cisco Networking Academy", 
    date: "May 30, 2026",
    image: "/cpp-logo.png", // Add certificate image URL here.
    file: "/certificates/C--_Essentials_1_certificate.pdf" },


  {
    title: "AI Impact Summit – Pre-Summit Event",
    issuer: "SAGE University, Bhopal",
    date: "12 December 2025",
    image: "/sage-certification-logo.png",
    file: "/certificates/AI-sage-certification.pdf"
  },


  { title: "Introduction to Artificial Intelligence", 
    issuer: "Simplilearn", 
    date: "7 March 2026",
    image: "/AL-logo.png", // Add certificate image URL here.
    file: "/certificates/Introduction_to_Artificial_Intelligence.pdf" },

  { title: "Getting Started with Generative AI", 
    issuer: "IBM SkillsBuild", 
    date: "17 October 2026",
    image: "/getting-logo.png", // Add certificate image URL here.
    file: "/certificates/getting-ai.pdf" }
];

// PROJECTS: replace each href with the deployed project URL or GitHub repository URL.
const initialProjects = [
  // Add an image or GIF path in image, for example: "/project-media/bugs-bags-preview.gif".
  // Keep image as an empty string to show the built-in artwork placeholder.
  { title: "Bugs Bags", type: "Full-stack e-commerce", description: "A modern bag-shopping experience with product browsing, cart flow, and checkout features.", image: "", tags: ["React", "Node.js", "MongoDB"], href: "https://github.com/your-username/bugs-bags" },
  { title: "Student Portfolio", type: "Frontend development", description: "A responsive student portfolio highlighting education, skills, certifications, and projects.", image: "", tags: ["HTML", "CSS", "JavaScript"], href: "https://github.com/your-username/student-portfolio" },
  { title: "Java Practice Hub", type: "Programming", description: "A collection of Java and DSA practice exercises focused on problem-solving fundamentals.", image: "", tags: ["Java", "DSA", "OOP"], href: "https://github.com/your-username/java-practice-hub" }
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const projects = initialProjects;
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const navItems = ["About", "Education", "Experience", "Skills", "Certifications", "Projects", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  async function submitContact(event) {
    event.preventDefault();
    setSending(true);
    setNotice("");
    try {
      const response = await fetch(
        // REPLACE_WITH_FORMSPREE_URL
        "https://formspree.io/f/xkjbkpny",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(form)
        }
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.errors?.[0]?.message || result.error || "Could not send your message.");
      }
      setNotice(result.message || "Thanks! Your message has been sent.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setNotice(error.message || "Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={dark ? "app dark" : "app light"}>
      {/* Header: brand, navigation, resume download, and theme controls. */}
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>IS<span>.</span></a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        </nav>
        <a className="btn primary header-resume" href="/Md_Imtiyaz_Ahmad_Resume.pdf" download="Md_Imtiyaz_Ahmad_Resume.pdf" onClick={closeMenu}>
          <Download size={16} /> <span>Download Resume</span>
        </a>
        <button className="theme-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
          {dark ? <Sun size={17} /> : <Moon size={17} />}<span>{dark ? "Light" : "Dark"}</span>
        </button>
        <button className="icon-btn mobile-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        {/* Home / hero section */}
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hello">Hello, I am </p>
            <h1>Md Imtiyaz <span>Ahmad.</span></h1>
            {/* <h2>Aspiring Software Developer <span className="muted">·</span> Backend Developer</h2> */}
            {/* span tag mai new technology */}
            <h2>Aspiring Software Developer <span className="muted">    </span>        </h2>
            <p className="hero-text">I enjoy building useful digital experiences and solving problems through clean, thoughtful code. Currently growing my skills in Java, web development, and backend technologies.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="btn secondary" href="#contact">Let's connect <Mail size={16} /></a>
            </div>
            <div className="socials">
              <a href="https://github.com/imtiyazsheikh33" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/md-imtiyaz-ahmad-878359376/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:imtiyazsheikh8607@gmail.com" aria-label="Email"><Mail /></a>
              <a href="https://www.instagram.com/imtiyaz_sheikh.33/" target="_blank" rel="noreferrer" aria-label="Instagram"> <Instagram/></a>
              
              {/*contact */}
            </div>
            <div className="hero-contact">
              {/* CONTACT DETAILS: replace the phone placeholder with your public contact number. */}
              <a href="tel:+91XXXXXXXXXX"><Phone size={15} /> +91-8651545807</a>
              <a href="mailto:@imtiyaz336" rel="noreferrer"><SiTelegram size={15}/>@imtiyaz336</a>
              <a href="mailto:imtiyazsheikh8607@gmail.com"><Mail size={15} /> imtiyazsheikh8607@gmail.com</a>
              <span><MapPin size={15} /> Bhopal, Madhya Pradesh, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-frame">
              {/* PROFILE IMAGE: put profile.jpg in client/public or update PROFILE_IMAGE above. */}
              <img className="profile-photo" src= "/profile-logo.jpeg" alt="Md Imtiyaz ahmad" onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling.style.display = "flex"; }} />
              <div className="photo-placeholder"><div className="photo-icon">IS</div><span>YOUR PHOTO HERE</span><small>Add client/public/profile.jpg or update PROFILE_IMAGE</small></div>
            </div>
            <div className="float-card"><Code2 size={19} /><div><strong>Explore. Experiment. Evolve.</strong><small>Better with every line of code.</small></div></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </div>
          <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        {/* About me section */}
        <section className="section content-section" id="about">
          <SectionHeading number="01" title="About me" subtitle="A little introduction" />
          <div className="about-grid">
            <p className="about-lead">Curious mind. <span>Builder's mindset.</span> Focused on getting better every day.</p>
            <div className="about-copy"><p>I'm an aspiring Software Engineer and B.Tech Computer Science student with a strong interest in Java backend development and full-stack web technologies. I enjoy solving problems, exploring new technologies, and building practical applications that turn ideas into real-world solutions.

            My current learning journey focuses on Java, Data Structures and Algorithms, OOP, SQL, JavaScript, React.js, Node.js, Express.js, MongoDB, and the MERN stack. I'm continuously improving my technical skills through hands-on projects, coding practice, and consistent learning, with the goal of becoming a skilled and industry-ready Software Engineer.</p></div>
          </div>
          <div className="stats"><div><strong>Java</strong><span>Core language</span></div><div><strong>MERN</strong><span>Learning stack</span></div><div><strong>DSA</strong><span>Problem solving</span></div></div>
        </section>

        {/* Education section */}
        <section className="section content-section" id="education">
          <SectionHeading number="02" title="Education" subtitle="Learning is a journey" />
          <div className="timeline">
            <TimelineItem 
            date="2025 – PRESENT" 
            title="Bachelor of Technology ( B.Tech ) – Computer Science and Engineering" 
            place="Sanjeev Agrawal Global Educational ( SAGE ) University, Bhopal, Madhya Pradesh." 
            text="Currently pursuing B.Tech in Computer Science and Engineering. Semester 1: 8.57 CGPA | Semester 2: 8.57 CGPA | Semester 3: 8.57 CGPA. Building strong foundations in programming, Data Structures and Algorithms, Java, DBMS, and Full Stack Development." />
            
            <TimelineItem 
            date="2022 - 2024" 
            title="Higher Secondary Education ( 12th - PCM )" 
            place="Islamia College, Darbhanga, Bihar." 
            text="Completed Higher Secondary Education in the Science stream ( Physics, Chemistry, and Mathematics ) under the Bihar School Examination Board ( BSEB ), securing 74.8%." />

            <TimelineItem 
            date="2020 - 2022" 
            title="Secondary Education (10th)" 
            place=" +2 Marwari High School, Darbhanga, Bihar." 
            text="Completed secondary education under the Bihar School Examination Board (BSEB), securing 63.6%. Studied ( Mathematics, Science, Urdu, Hindi, and Social Science )." />
          </div>
        </section>

        {/* Experience section */}
        
<section className="section content-section" id="experience">
  <SectionHeading
    number="03"
    title="Experience"
    subtitle="My journey through teamwork, innovation, and learning"
  />

  <div className="experience-card">
    <div className="experience-icon">
      {/* <Sparkles /> */}
      <img src={sihLogo} alt="sih-logo" className="w-10 h-10 object-contain"/>
    </div>

    <div>
      <span className="tag">HACKATHON & TEAM COLLABORATION</span>

      <h3>Team Member – Smart India Hackathon ( SIH ) 2026</h3>

      <p className="muted-text">
        Participated as a Team Member of Neural-Netters in
        Smart India Hackathon (SIH) 2026, representing
        Sanjeev Agrawal Global Educational University, Bhopal.
        Collaborating with teammates to explore innovative,
        technology-driven solutions to real-world challenges.
      </p>
      <ul>
        <li>
          Collaborating with team members on innovative
          problem-solving approaches.
        </li>
        <li>
          Researching and analyzing real-world problem statements.
        </li>
        <li>
          Contributing ideas toward technology-based solutions.
        </li>
        <li>
          Participating in brainstorming and technical discussions.
        </li>
        <li>
          Strengthening teamwork, communication, and
          project collaboration skills.
        </li>
      </ul>
   <div className="experience-meta">
        <span>2026 </span>
        <span>Neural-Netters </span>
        <span>Team Member</span>
      </div>
    </div>
  </div>

</section>


        {/* Skills section */}
        <section className="section content-section" id="skills">
          <SectionHeading number="04" title="Skills & tools" subtitle="Technologies I work with" />
          <div className="skills-category-grid">
            {skillCategories.map((category) => (
              <article className="skills-category-card" key={category.name}>
                <h3>{category.name}</h3>
                <div className="skill-items">
                  {category.skills.map((skill) => (
                    <div className="skill-item" key={skill.name}>
                      <img src={skill.icon} alt={`${skill.name} icon`} aria-hidden="true" /> {/* Paste the custom icon URL in this skill's icon property above. */}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications section: replace the sample PDF paths with your certificates. */}
        <section className="section content-section" id="certifications">
          <SectionHeading number="05" title="Certifications" subtitle="Learning beyond the classroom" />
          <div className="certifications-grid">{certifications.map((cert) => <article className="cert-card" key={cert.title}>
            <div className="cert-mark"><img className="cert-mark-image" src={cert.image || undefined} alt={`${cert.title} certificate`} /></div><div className="cert-content"><h3>{cert.title}</h3>
              <p className="muted-text">{cert.issuer} · {cert.date}</p>
              <a className="btn secondary cert-link" href={cert.file} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={16} /></a>
            </div>
          </article>)}</div>
        </section>

        {/* Projects section */}
        <section className="section content-section" id="projects">
          <SectionHeading number="06" title="Selected projects" subtitle="A few things I've created" />
          <div className="projects-grid">{projects.map((project, i) => <article className="project-card" key={`${project.title}-${i}`}>
            {/* PROJECT MEDIA: set image in initialProjects to a .jpg, .png, .webp, or .gif path. */}
            <div className="project-image">
              {project.image ? (
                <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
              ) : (
                <div className={`project-art art-${i % 3}`}>
                  <span>0{i + 1}</span>
                  <Code2 size={44} />
                </div>
              )}
            </div>
            <div className="project-body"><span className="tag">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              {/* PROJECT LINK: customize the href in initialProjects for each project. */}
              <a className="btn secondary project-link" href={project.href} target="_blank" rel="noreferrer">View project <ArrowUpRight size={16} /></a>
            </div>
          </article>)}</div>
        </section>

        {/* Contact section and message form */}
        <section className="section content-section contact-section" id="contact">
          <SectionHeading number="07" title="Let's talk" subtitle="Have an idea or opportunity?" />
          <div className="contact-grid"><div><h3>Let's build something<br /><span>meaningful together.</span></h3><p className="muted-text">I'm always excited to connect with fellow developers, explore new technologies, and work on innovative ideas. Whether it's a project collaboration, internship opportunity, or tech discussion, feel free to reach out. I'd love to connect and learn together!</p><a className="contact-email" href="mailto:imtiyazsheikh8607@gmail.com"><Mail size={18} /> imtiyazsheikh8607@gmail.com</a></div>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-row"><label>Your name<input required maxLength="80" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" /></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@email.com" /></label></div>
              <label>Subject<input required maxLength="120" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="What is this about?" /></label>
              <label>Message<textarea required maxLength="5000" rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about it..." /></label>
              <button className="btn primary submit-btn" disabled={sending}>{sending ? "Sending..." : "Send message"} <Send size={16} /></button>
              {notice && <p className="notice" role="status"><CheckCircle2 size={16} />{notice}</p>}
            </form>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer>
        <a className="brand" href="#home">IS<span>.</span></a>
        <div className="footer-credit">
          <p>Designed & Built with ❤️ by Md Imtiyaz Ahmad</p>
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

function SectionHeading({ number, title, subtitle }) {
  return <div className="section-heading"><span className="section-number">{number} / 07</span><div><h2>{title}</h2><p>{subtitle}</p></div></div>;
}
function TimelineItem({ date, title, place, text }) {
  return <div className="timeline-item"><span className="timeline-dot" /><div className="timeline-date">{date}</div><div><h3>{title}</h3><strong>{place}</strong><p>{text}</p></div></div>;
}

export default App;