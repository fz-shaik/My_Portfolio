import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import "./About.css";

const typingTexts = [
  "Java Full Stack Developer",
  "Passionate Software Engineer",
  "Building Scalable Web Applications",
  "Turning Ideas Into Real Projects",
];

const techStack = [
  {
    category: "Programming Languages",
    technologies: [
      ["Java", "java"],
      ["C", "c"],
      ["JavaScript", "javascript"],
      ["Python", "python"],
    ],
  },
  {
    category: "Frontend Development",
    technologies: [
      ["HTML5", "html5"],
      ["CSS3", "css3"],
      ["React.js", "react"],
      ["TypeScript", "typescript"],
      ["Tailwind CSS", "tailwindcss"],
    ],
  },
  {
    category: "Backend Development",
    technologies: [
      ["Core Java", "java"],
      ["Spring", "spring"],
      ["Spring Boot", "spring"],
      ["RESTful APIs", "fastapi"],
      ["JPA", "hibernate"],
    ],
  },
  {
    category: "Databases",
    technologies: [
      ["MySQL", "mysql"],
      ["MongoDB", "mongodb"],
      ["PostgreSQL", "postgresql"],
      ["Firebase", "firebase"],
    ],
  },
  {
    category: "Tools & Platforms",
    technologies: [
      ["Git", "git"],
      ["GitHub", "github"],
      ["VS Code", "vscode"],
      ["Eclipse IDE", "eclipse"],
      ["IntelliJ IDEA", "intellij"],
      ["GitHub Actions", "githubactions"],
      ["Vercel", "vercel"],
      ["Render", "render"],
    ],
  },
];

function TypingAnimation() {
  const [text, setText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[textIndex];

    let delay = deleting ? 45 : 90;

    if (!deleting && text === currentText) {
      delay = 1600;
    }

    if (deleting && text === "") {
      delay = 400;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (text === currentText) {
          setDeleting(true);
        } else {
          setText(currentText.substring(0, text.length + 1));
        }
      } else {
        if (text === "") {
          setDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        } else {
          setText(currentText.substring(0, text.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, textIndex]);

  return (
    <div className="typing-container">
      <span className="typing-text">{text}</span>
      <span className="typing-cursor">|</span>
    </div>
  );
}

function TechIcon({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="tech-card">
      <img
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`}
        alt={`${name} icon`}
        className="tech-icon"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <span>{name}</span>
    </div>
  );
}

export default function About() {
  const { isLight } = useTheme();

  return (
    <main className={`about-page ${isLight ? "about-light" : "about-dark"}`}>
      {/* HERO SECTION */}
      <section className="about-hero">
        <Link
          to="/"
          className="absolute top-5 left-5 sm:top-7 sm:left-8 z-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#36bcf7] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          Back to Portfolio
        </Link>

        <div className="hero-content">

          <p className="hero-label">ABOUT ME</p>

          <h1>
            Shaik Mohammed <span>Fayaz</span>
          </h1>

          <h2>
            Java Full Stack Developer
            <span className="hero-divider"> | </span>
            Computer Science Engineering Student
          </h2>

          <p className="hero-description">
            Building scalable web applications and turning ideas into real
            projects.
          </p>

          <TypingAnimation />
        </div>

        <div className="hero-decoration">
          <div className="hero-circle"></div>
          <div className="hero-circle circle-two"></div>
        </div>
      </section>

      {/* ABOUT ME & CAREER GOALS */}
      <section className="about-section">
        <div className="section-heading">
          <span className="section-tag">WHO I AM</span>
          <h2>
            About Me <span>&amp; Career Goals</span>
          </h2>
          <div className="heading-line"></div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I&apos;m a driven Computer Science Engineering student pursuing a
              B.Tech at <strong>Narasaraopeta Engineering College</strong>, with
              strong foundations in Data Structures &amp; Algorithms and
              Object-Oriented Programming.
            </p>

            <ul className="about-list">
              <li>
                <span className="list-icon">💻</span>
                Proficient in Java, Spring Boot, React.js, MySQL and REST APIs.
              </li>

              <li>
                <span className="list-icon">🚀</span>
                Interested in Full Stack Web Development and Backend Development.
              </li>

              <li>
                <span className="list-icon">🧠</span>
                Passionate about solving technical challenges and building
                scalable software.
              </li>

              <li>
                <span className="list-icon">🌱</span>
                Constantly learning new technologies and improving my
                development skills.
              </li>
            </ul>

            <div className="career-goals">
              <h3>🎯 Career Goals</h3>

              <ul>
                <li>Become a skilled Java Full Stack Software Engineer.</li>
                <li>Develop scalable and efficient backend applications.</li>
                <li>Strengthen my knowledge of Java, DSA and system design.</li>
                <li>
                  Build real-world projects and contribute to innovative
                  solutions.
                </li>
                <li>
                  Continuously learn and grow through collaboration and
                  experience.
                </li>
              </ul>
            </div>

            <div className="learning-box">
              <h3>📚 Currently Learning</h3>
              <p>
                Advanced Java · Data Structures &amp; Algorithms · Spring Boot ·
                JPA · Docker · Kubernetes
              </p>
            </div>

            <p className="about-location">📍 Narasaraopet, India</p>
          </div>

          {/* LAPTOP ANIMATION */}
          <div className="laptop-animation">
            <img
              src="https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif"
              alt="Developer coding on a laptop"
            />
            <div className="laptop-caption">
              <span className="caption-dot"></span>
              Always building. Always learning.
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="tech-section">
        <div className="section-heading">
          <span className="section-tag">MY SKILLS</span>
          <h2>
            Tech <span>Stack</span>
          </h2>
          <div className="heading-line"></div>
          <p className="tech-subtitle">
            Technologies and tools I use to build modern applications.
          </p>
        </div>

        <div className="tech-categories">
          {techStack.map((group) => (
            <div className="tech-category" key={group.category}>
              <h3>{group.category}</h3>

              <div className="tech-grid">
                {group.technologies.map(([name, icon]) => (
                  <TechIcon key={name} name={name} icon={icon} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
