import { Link } from "react-router-dom";
import { ArrowLeft, Download, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";

export default function Resume() {
  const { isLight } = useTheme();

  return (
    <main
      className={`min-h-screen py-16 px-4 sm:px-8 transition-colors duration-500 relative ${
        isLight ? "bg-zinc-100 text-zinc-900" : "bg-black text-white"
      }`}
    >
      <Link
        to="/"
        className={`absolute top-5 left-5 sm:top-7 sm:left-8 z-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors ${
          isLight
            ? "text-sky-600 hover:text-zinc-900"
            : "text-[#36bcf7] hover:text-white"
        }`}
      >
        <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
        Back to Portfolio
      </Link>

      <div className="max-w-[780px] mx-auto pt-6">
        <div className="flex justify-end mb-4">
          <a
            href="https://fz-shaik.github.io/Resume/mfshaik_resume.pdf"
            download="Shaik_Mohammed_Fayaz_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md ${
              isLight
                ? "bg-zinc-900 text-white hover:bg-zinc-800"
                : "bg-[#36bcf7] text-black hover:bg-white"
            }`}
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        </div>

        <div className="w-full bg-white text-zinc-900 p-6 sm:p-10 md:p-12 shadow-2xl rounded-lg font-serif leading-relaxed text-xs sm:text-sm">
          {/* Resume Header */}
          <div className="text-center border-b-2 border-zinc-900 pb-3 mb-5">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-widest text-zinc-900 uppercase mb-1 font-sans">
              SHAIK MOHAMMED FAYAZ
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-sans text-zinc-700 mt-2">
              <span className="flex items-center gap-1 font-mono font-medium text-zinc-800">
                <Phone className="w-3 h-3 text-zinc-500" />
                <span>+91 9182622928</span>
              </span>
              <span className="text-zinc-300 hidden sm:inline">•</span>
              <a
                href="mailto:mfshaik03@gmail.com"
                className="flex items-center gap-1 hover:text-blue-600 font-medium transition-colors"
              >
                <Mail className="w-3 h-3 text-zinc-500" />
                <span>mfshaik03@gmail.com</span>
              </a>
              <span className="text-zinc-300 hidden sm:inline">•</span>
              <a
                href="https://www.linkedin.com/in/shaik-mohammed-fayaz-4448672b3/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-blue-600 font-medium transition-colors"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>linkedin.com</span>
              </a>
              <span className="text-zinc-300 hidden sm:inline">•</span>
              <a
                href="https://github.com/fz-shaik"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-blue-600 font-medium transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>github.com</span>
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-800 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-zinc-800 text-xs sm:text-[13px] leading-relaxed">
              Driven Computer Science Engineering student with strong foundations in Data Structures &amp; Algorithms and
              Object-Oriented Programming (OOP). Proficient in Java, Spring Boot, React.js, MySQL, and REST APIs, with hands-on
              experience in full-stack development. Passionate about solving challenges, embracing new technologies, and building
              scalable software solutions.
            </p>
          </div>

          {/* Skills */}
          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-800 pb-1 mb-2">
              Skills
            </h2>
            <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1">
              <li><span className="font-bold text-zinc-900 font-sans">Programming Languages:</span> Java, C</li>
              <li><span className="font-bold text-zinc-900 font-sans">Frontend Development:</span> HTML5, CSS3, React.js, JavaScript</li>
              <li><span className="font-bold text-zinc-900 font-sans">Backend Development:</span> Spring Boot, Core Java, RESTful APIs</li>
              <li><span className="font-bold text-zinc-900 font-sans">Database:</span> MySQL, MongoDB</li>
              <li><span className="font-bold text-zinc-900 font-sans">Core Concepts:</span> Data Structures &amp; Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS)</li>
              <li><span className="font-bold text-zinc-900 font-sans">Development Tools &amp; IDEs:</span> VS Code, Eclipse IDE, IntelliJ IDEA</li>
              <li><span className="font-bold text-zinc-900 font-sans">Deployment &amp; CI/CD:</span> Git, GitHub Actions, Vercel</li>
            </ul>
          </div>

          {/* Experience */}
          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-800 pb-1 mb-2">
              Experience
            </h2>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
              <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">
                Java Full Stack Development Intern, <span className="font-normal">Datavalley India Pvt. Ltd.</span>
              </h3>
              <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">May 2026 – July 2026</span>
            </div>
            <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1 mt-1.5">
              <li>Completed 2-month internship in Java Full Stack Development, gaining hands-on experience in Core Java, JDBC, Servlets, JSP, Spring Boot, HTML, CSS, and SQL.</li>
              <li>Developed backend applications using Java and Spring Boot with MVC architecture and RESTful APIs, integrating MySQL for database connectivity, CRUD operations, and data management.</li>
              <li>Applied Java full-stack development skills to integrate frontend components with backend services and database operations.</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-800 pb-1 mb-2.5">
              Projects
            </h2>
            <div className="space-y-3.5">
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <div>
                    <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">Vahaan Bazaar – Full-Stack Vehicle Marketplace</h3>
                    <p className="text-[11px] italic text-zinc-600 font-sans">React.js, Spring Boot, MongoDB, REST APIs, Vercel</p>
                  </div>
                  <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">Nov 2025 – Dec 2025</span>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1 mt-1">
                  <li>Developed a full-stack online vehicle marketplace enabling users to buy and sell vehicles through a centralized digital platform.</li>
                  <li>Built features for vehicle listing, browsing, and management, providing a convenient alternative to traditional showroom-based transactions.</li>
                  <li>Developed RESTful APIs and integrated MongoDB for database operations and application data management.</li>
                  <li>Deployed the application on Vercel for accessible web hosting.</li>
                </ul>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <div>
                    <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">My Personal Portfolio</h3>
                    <p className="text-[11px] italic text-zinc-600 font-sans">React.js, JavaScript, Tailwind CSS, HTML5, CSS3, Vercel</p>
                  </div>
                  <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">Jun 2025 – Jul 2025</span>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1 mt-1">
                  <li>Designed and developed a responsive personal portfolio website showcasing technical skills, projects, education, certifications, and experience.</li>
                  <li>Built interactive UI components with modern design, smooth animations, and responsive layouts for an engaging user experience.</li>
                  <li>Integrated direct links to GitHub repositories and live project demonstrations, and deployed the portfolio using GitHub Actions.</li>
                </ul>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <div>
                    <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">Kondaveedu – Historical Tourism Mobile Application</h3>
                    <p className="text-[11px] italic text-zinc-600 font-sans">Flutter, Google Antigravity, AI-Assisted Development</p>
                  </div>
                  <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">Feb 2026 – Apr 2026</span>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1 mt-1">
                  <li>Developed a tourism mobile application in collaboration with a college team to promote Kondaveedu Fort, a historical landmark in Palnadu district, by showcasing its heritage and tourist attractions.</li>
                  <li>Integrated tourism-related features to provide information about attractions, exploration, trekking, viewpoints, and other visitor activities.</li>
                  <li>Utilized AI-assisted development tools to support application development and UI design, creating a structured and user-friendly interface.</li>
                  <li>Assisted in deploying the application through the college’s Google Play Console account for initial testing.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-800 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-1.5 text-xs sm:text-[13px] text-zinc-800">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <div><span className="font-bold text-zinc-900">B.Tech in Computer Science and Engineering</span>, Narasaraopeta Engineering College, CGPA 8.5</div>
                <span className="font-bold text-zinc-900 font-sans shrink-0">2027</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <div><span className="font-bold text-zinc-900">Intermediate (MPC)</span>, Sri Chaitanya Junior College, Narasaraopet, 86%</div>
                <span className="font-bold text-zinc-900 font-sans shrink-0">2023</span>
              </div>
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-800 pb-1 mb-2">
              Certifications &amp; Achievements
            </h2>
            <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-2">
              <li><span className="font-bold text-zinc-900 font-sans">Web Development – Simplilearn SkillUp:</span> Completed foundational training in web technologies and responsive web development.</li>
              <li><span className="font-bold text-zinc-900 font-sans">Generative AI – Google Cloud:</span> Earned 22 Skill Badges across Beginner, Advanced, and GAIL pathways in Generative AI and prompt engineering.</li>
              <li><span className="font-bold text-zinc-900 font-sans">College Appreciation Certificate:</span> Recognized for developing a Kondaveedu tourism app using AI tools and presenting it to the Palnadu District Collector.</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
