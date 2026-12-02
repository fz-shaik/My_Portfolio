import { motion } from "framer-motion";
import { X, Download, FileText, ExternalLink, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useTheme } from "@/context/ThemeContext";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { isLight } = useTheme();
  if (!isOpen) return null;

  const handleDownload = () => {
    const resumeHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SHAIK MOHAMMED FAYAZ - Resume</title>
    <style>
        @page {
            size: A4;
            margin: 12mm 15mm;
        }
        body {
            font-family: 'Times New Roman', Times, serif;
            color: #111;
            line-height: 1.45;
            margin: 0;
            padding: 20px;
            background: #fff;
        }
        .header {
            text-align: center;
            margin-bottom: 14px;
            border-bottom: 2px solid #111;
            padding-bottom: 10px;
        }
        .name {
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: 2px;
        }
        .subtitle {
            font-size: 15px;
            font-weight: 600;
            margin-bottom: 6px;
            color: #222;
            font-family: Arial, Helvetica, sans-serif;
        }
        .contact {
            font-size: 11px;
            font-family: Arial, Helvetica, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            color: #333;
        }
        .contact a {
            color: #0b57d0;
            text-decoration: none;
            font-weight: 500;
        }
        .section-title {
            font-size: 13px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1.2px;
            border-bottom: 1.5px solid #222;
            margin-top: 14px;
            margin-bottom: 8px;
            padding-bottom: 3px;
            font-family: Arial, Helvetica, sans-serif;
            color: #000;
        }
        p {
            margin: 4px 0;
            font-size: 12px;
        }
        ul {
            margin: 4px 0 8px 0;
            padding-left: 20px;
            font-size: 12px;
        }
        li {
            margin-bottom: 4px;
        }
        .bold {
            font-weight: bold;
        }
        .flex-between {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            font-size: 12px;
            margin-bottom: 4px;
        }
        .tech-used {
            font-size: 11px;
            font-style: italic;
            color: #444;
        }
        @media print {
            body { padding: 0; }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="name">SHAIK MOHAMMED FAYAZ</div>
        <div class="subtitle">Full Stack Developer</div>
        <div class="contact">
            <span>+91 9182622928</span> • 
            <a href="mailto:mfshaik03@gmail.com">mfshaik03@gmail.com</a> • 
            <a href="https://www.linkedin.com/in/shaik-mohammed-fayaz-4448672b3/" target="_blank">linkedin.com</a> • 
            <a href="https://github.com/fz-shaik" target="_blank">github.com</a>
        </div>
    </div>

    <div class="section-title">Summary</div>
    <p>Driven Computer Science Engineering student with strong proficiency in Data Structures & Algorithms and Object-Oriented Programming. Skilled in Java, Spring Boot, React.js, MySQL, and REST APIs, with hands-on experience in full-stack development.Ready to solve real-world problems, and contribute to innovative solutions.</p>

    <div class="section-title">Education</div>
    <div class="flex-between">
        <span><span class="bold">B.Tech. Computer Science Engineering</span><br><i>Narasaraopeta Engineering College, Narasaraopeta</i></span>
        <span style="text-align: right;"><span class="bold">Graduate: 2027</span><br>CGPA: 8.2 / 10</span>
    </div>

    <div class="section-title">Technical Skills</div>
    <ul>
        <li><span class="bold">Programming :</span> Java, C</li>
        <li><span class="bold">Programming Languages:</span> Java, C</li>
        <li><span class="bold">Frontend Development:</span> HTML5, CSS3, React.js, JavaScript</li>
        <li><span class="bold">Backend Development:</span> Spring Boot, Core Java, RESTful APIs</li>
        <li><span class="bold">Database:</span> MySQL, MongoDB</li>
        <li><span class="bold">Core Concepts:</span> Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS)</li>
        <li><span class="bold">Development Tools & IDEs:</span> VS Code, Eclipse IDE, IntelliJ IDEA</li>
        <li><span class="bold">Deployment & CI/CD:</span> Git, GitHub Actions, Vercel</li>
    </ul>

    <div class="section-title">Experience</div>
    <div class="flex-between">
        <span><span class="bold">Java Full Stack Development Intern</span>, Datavalley India Pvt. Ltd.</span>
        <span class="bold">May 2026 – July 2026</span>
    </div>
    <ul>
        <li>Completed 2-month internship in Java Full Stack Development, gaining hands-on experience in Core Java, JDBC, Servlets, JSP, Spring Boot, HTML, CSS, and SQL.</li>
        <li>Developed backend applications using Java and Spring Boot with MVC architecture and RESTful APIs, integrating MySQL for database connectivity, CRUD operations, and data management.</li>
        <li>Applied Java full-stack development skills to integrate frontend components with backend services and database operations.</li>
    </ul>

    <div class="section-title">Projects</div>
    <div class="flex-between">
        <span><span class="bold">Vahaan Bazaar – Full-Stack Vehicle Marketplace</span><br><i>React.js, Spring Boot, MongoDB, REST APIs, Vercel</i></span>
        <span class="bold">Nov 2025 – Dec 2025</span>
    </div>
    <ul>
        <li>Developed a full-stack online vehicle marketplace enabling users to buy and sell vehicles through a centralized digital platform.</li>
        <li>Built features for vehicle listing, browsing, and management, providing a convenient alternative to traditional showroom-based transactions.</li>
        <li>Developed RESTful APIs and integrated MongoDB for database operations and application data management.</li>
        <li>Deployed the application on Vercel for accessible web hosting.</li>
    </ul>

    <div class="flex-between" style="margin-top: 8px;">
        <span><span class="bold">My Personal Portfolio</span><br><i>React.js, JavaScript, Tailwind CSS, HTML5, CSS3, Vercel</i></span>
        <span class="bold">Jun 2025 – Jul 2025</span>
    </div>
    <ul>
        <li>Designed and developed a responsive personal portfolio website showcasing technical skills, projects, education, certifications, and experience.</li>
        <li>Built interactive UI components with modern design, smooth animations, and responsive layouts for an engaging user experience.</li>
        <li>Integrated direct links to GitHub repositories and live project demonstrations, and deployed the portfolio using GitHub Actions.</li>
    </ul>

    <div class="flex-between" style="margin-top: 8px;">
        <span><span class="bold">Kondaveedu – Historical Tourism Mobile Application</span><br><i>Flutter, Google Antigravity, AI-Assisted Development</i></span>
        <span class="bold">Feb 2026 – Apr 2026</span>
    </div>
    <ul>
        <li>Developed a tourism mobile application in collaboration with a college team to promote Kondaveedu Fort, a historical landmark in Palnadu district, by showcasing its heritage and tourist attractions.</li>
        <li>Integrated tourism-related features to provide information about attractions, exploration, trekking, viewpoints, and other visitor activities.</li>
        <li>Utilized AI-assisted development tools to support application development and UI design, creating a structured and user-friendly interface.</li>
        <li>Assisted in deploying the application through the college’s Google Play Console account for initial testing.</li>
    </ul>

    <div class="section-title">Education</div>
    <div class="flex-between">
        <span><span class="bold">B.Tech in Computer Science and Engineering</span>, Narasaraopeta Engineering College, CGPA 8.5</span>
        <span class="bold">2027</span>
    </div>
    <div class="flex-between">
        <span><span class="bold">Intermediate (MPC)</span>, Sri Chaitanya Junior College, Narasaraopet, 86%</span>
        <span class="bold">2023</span>
    </div>

    <div class="section-title">Certifications & Achievements</div>
    <ul>
        <li><span class="bold">Web Development – Simplilearn SkillUp:</span> Completed foundational training in web technologies and responsive web development.</li>
        <li><span class="bold">Generative AI – Google Cloud:</span> Earned 22 Skill Badges across Beginner, Advanced, and GAIL pathways in Generative AI and prompt engineering.</li>
        <li><span class="bold">College Appreciation Certificate:</span> Recognized for developing a Kondaveedu tourism app using AI tools and presenting it to the Palnadu District Collector.</li>
    </ul>

    <script>
        window.onload = function() {
            window.print();
        };
    </script>
</body>
</html>
    `;

    const printWin = window.open("", "_blank");
    if (printWin) {
      printWin.document.write(resumeHTML);
      printWin.document.close();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 backdrop-blur-md overflow-hidden ${
        isLight ? "bg-black/45" : "bg-black/85"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`relative w-full max-w-4xl h-[92vh] max-h-[900px] border rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col ${
          isLight ? "bg-white border-zinc-200" : "bg-zinc-900 border-white/15"
        }`}
      >
        {/* Header Bar */}
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-3.5 border-b backdrop-blur-xl shrink-0 ${
            isLight ? "border-zinc-200 bg-zinc-50/90" : "border-white/10 bg-black/60"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className={`p-2 rounded-lg ${
                isLight ? "bg-zinc-200/80 text-zinc-900" : "bg-white/10 text-white"
              }`}
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h2
                className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${
                  isLight ? "text-zinc-900" : "text-white"
                }`}
              >
                Resume Preview
              </h2>
              <p
                className={`text-[10px] hidden sm:block ${
                  isLight ? "text-zinc-500" : "text-white/50"
                }`}
              >
                SHAIK MOHAMMED FAYAZ — Full Stack Developer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleDownload}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold text-[11px] sm:text-xs tracking-wider uppercase active:scale-95 transition-all duration-200 shadow-md cursor-pointer ${
                isLight
                  ? "bg-zinc-900 text-white hover:bg-zinc-800"
                  : "bg-white text-black hover:bg-zinc-200"
              }`}
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>

            <button
              onClick={onClose}
              className={`p-1.5 sm:p-2 rounded-xl transition-colors cursor-pointer ${
                isLight
                  ? "bg-zinc-200/80 hover:bg-zinc-300 text-zinc-900"
                  : "bg-white/10 hover:bg-white/20 text-white"
              }`}
              aria-label="Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Container */}
        <div
          className={`flex-1 overflow-y-auto p-3 sm:p-6 md:p-8 flex justify-center items-start scrollbar-thin ${
            isLight
              ? "bg-zinc-100 scrollbar-thumb-zinc-300"
              : "bg-zinc-950 scrollbar-thumb-white/20"
          }`}
        >
          <div className="w-full max-w-[760px] bg-white text-zinc-900 p-5 sm:p-8 md:p-11 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-md sm:rounded-lg font-serif leading-relaxed text-xs sm:text-sm my-auto">
            {/* Resume Header */}
            <div className="text-center border-b-2 border-zinc-900 pb-3 mb-5">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-widest text-zinc-900 uppercase mb-1 font-sans">
                SHAIK MOHAMMED FAYAZ
              </h1>
              <h2 className="text-sm sm:text-base font-semibold text-zinc-700 font-sans mb-3">
                Full Stack Developer
              </h2>
              
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-sans text-zinc-700">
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

            {/* Summary */}
            <div className="mb-5">
              <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b-1.5 border-zinc-800 pb-1 mb-2">
                Professional Summary
              </h2>
              <p className="text-zinc-800 text-xs sm:text-[13px] leading-relaxed">
                Driven Computer Science Engineering student with strong foundations in Data Structures &amp; Algorithms and
                Object-Oriented Programming (OOP). Proficient in Java, Spring Boot, React.js, MySQL, and REST APIs, with hands-on
                experience in full-stack development. Passionate about solving challenges, embracing new technologies, and building
                scalable software solutions.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mb-5">
              <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b-1.5 border-zinc-800 pb-1 mb-2">
                Skills
              </h2>
              <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1">
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Programming Languages:</span> Java, C
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Frontend Development:</span> HTML5, CSS3, React.js, JavaScript
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Backend Development:</span> Spring Boot, Core Java, RESTful APIs
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Database:</span> MySQL, MongoDB
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Core Concepts:</span> Data Structures &amp; Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS)
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Development Tools &amp; IDEs:</span> VS Code, Eclipse IDE, IntelliJ IDEA
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Deployment &amp; CI/CD:</span> Git, GitHub Actions, Vercel
                </li>
              </ul>
            </div>

            {/* Experience */}
            <div className="mb-5">
              <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b-1.5 border-zinc-800 pb-1 mb-2">
                Experience
              </h2>
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <div>
                    <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">
                      Java Full Stack Development Intern, <span className="font-normal">Datavalley India Pvt. Ltd.</span>
                    </h3>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="font-bold text-xs text-zinc-900 font-sans block sm:inline">
                      May 2026 – July 2026
                    </span>
                  </div>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-1 mt-1.5">
                  <li>Completed 2-month internship in Java Full Stack Development, gaining hands-on experience in Core Java, JDBC, Servlets, JSP, Spring Boot, HTML, CSS, and SQL.</li>
                  <li>Developed backend applications using Java and Spring Boot with MVC architecture and RESTful APIs, integrating MySQL for database connectivity, CRUD operations, and data management.</li>
                  <li>Applied Java full-stack development skills to integrate frontend components with backend services and database operations.</li>
                </ul>
              </div>
            </div>

            {/* Projects */}
            <div className="mb-5">
              <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b-1.5 border-zinc-800 pb-1 mb-2.5">
                Projects
              </h2>

              <div className="space-y-3.5">
                <div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <div>
                      <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">
                        Vahaan Bazaar – Full-Stack Vehicle Marketplace
                      </h3>
                      <p className="text-[11px] italic text-zinc-600 font-sans">
                        React.js, Spring Boot, MongoDB, REST APIs, Vercel
                      </p>
                    </div>
                    <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">
                      Nov 2025 – Dec 2025
                    </span>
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
                      <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">
                        My Personal Portfolio
                      </h3>
                      <p className="text-[11px] italic text-zinc-600 font-sans">
                        React.js, JavaScript, Tailwind CSS, HTML5, CSS3, Vercel
                      </p>
                    </div>
                    <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">
                      Jun 2025 – Jul 2025
                    </span>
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
                      <h3 className="font-bold text-xs sm:text-[13px] text-zinc-900">
                        Kondaveedu – Historical Tourism Mobile Application
                      </h3>
                      <p className="text-[11px] italic text-zinc-600 font-sans">
                        Flutter, Google Antigravity, AI-Assisted Development
                      </p>
                    </div>
                    <span className="font-bold text-xs text-zinc-900 font-sans shrink-0">
                      Feb 2026 – Apr 2026
                    </span>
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
              <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b-1.5 border-zinc-800 pb-1 mb-2">
                Education
              </h2>
              <div className="space-y-1.5 text-xs sm:text-[13px] text-zinc-800">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <div>
                    <span className="font-bold text-zinc-900">B.Tech in Computer Science and Engineering</span>, Narasaraopeta Engineering College, CGPA 8.5
                  </div>
                  <span className="font-bold text-zinc-900 font-sans shrink-0">2027</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <div>
                    <span className="font-bold text-zinc-900">Intermediate (MPC)</span>, Sri Chaitanya Junior College, Narasaraopet, 86%
                  </div>
                  <span className="font-bold text-zinc-900 font-sans shrink-0">2023</span>
                </div>
              </div>
            </div>

            {/* Certifications & Achievements */}
            <div>
              <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-zinc-900 border-b-1.5 border-zinc-800 pb-1 mb-2">
                Certifications &amp; Achievements
              </h2>
              <ul className="list-disc pl-4 text-xs sm:text-[13px] text-zinc-800 space-y-2">
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Web Development – Simplilearn SkillUp:</span> Completed foundational training in web technologies and responsive web development.
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">Generative AI – Google Cloud:</span> Earned 22 Skill Badges across Beginner, Advanced, and GAIL pathways in Generative AI and prompt engineering.
                </li>
                <li>
                  <span className="font-bold text-zinc-900 font-sans">College Appreciation Certificate:</span> Recognized for developing a Kondaveedu tourism app using AI tools and presenting it to the Palnadu District Collector.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
