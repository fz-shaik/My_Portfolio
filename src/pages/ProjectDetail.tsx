import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Layers,
  MapPin,
  Compass,
  Smartphone,
  Sparkles,
  Code2,
  Eye,
  Layout,
  Palette,
  Rocket,
  Globe,
  Cpu,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";

const base = import.meta.env.BASE_URL;

interface ProjectData {
  slug: string;
  subtitle: string;
  title: string;
  highlight: string;
  tagline: string;
  image: string;
  github: string;
  liveUrl?: string;
  readmeIntro: string;
  readmeBullets: { label: string; text: string }[];
  features: { icon: LucideIcon; title: string; description: string }[];
  technologies: { name: string; role: string; icon: string }[];
}

const PROJECTS: Record<string, ProjectData> = {
  "tourist-app": {
    slug: "tourist-app",
    subtitle: "Mobile Application · Feb 2026 – Apr 2026",
    title: "Kondaveedu",
    highlight: "Tourist App",
    tagline:
      "A historical tourism mobile application built with a college team to promote Kondaveedu Fort in Palnadu district, showcasing its heritage, attractions, and visitor activities.",
    image: `${base}assets/tourist_app.png`,
    github: "https://github.com/fz-shaik/Tourist-App",
    readmeIntro:
      "Kondaveedu – Historical Tourism Mobile Application is a collaborative Flutter app designed to guide visitors through the rich heritage of Kondaveedu Fort.",
    readmeBullets: [
      {
        label: "Mobile Framework:",
        text: "Built with Flutter for a smooth, cross-platform mobile experience.",
      },
      {
        label: "AI-Assisted Development:",
        text: "Leveraged Google Antigravity and AI tools to accelerate UI design and feature structuring.",
      },
      {
        label: "Tourism Features:",
        text: "Includes attraction guides, trekking routes, viewpoints, and exploration details.",
      },
      {
        label: "Deployment:",
        text: "Assisted in deploying the app via the college's Google Play Console account for initial testing.",
      },
    ],
    features: [
      {
        icon: MapPin,
        title: "Heritage & Attractions Guide",
        description:
          "Detailed information about historical monuments, temples, and key landmarks across Kondaveedu Fort.",
      },
      {
        icon: Compass,
        title: "Trekking & Viewpoints",
        description:
          "Dedicated sections for trekking trails, scenic viewpoints, and outdoor visitor activities.",
      },
      {
        icon: Smartphone,
        title: "User-Friendly Mobile UI",
        description:
          "Structured, intuitive navigation designed for tourists exploring on the go.",
      },
      {
        icon: Sparkles,
        title: "AI-Assisted Workflow",
        description:
          "Built using Google Antigravity and AI-assisted development tools for rapid prototyping.",
      },
    ],
    technologies: [
      {
        name: "Flutter",
        role: "Mobile Framework",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
      },
      {
        name: "Dart",
        role: "Language",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg",
      },
      {
        name: "Android",
        role: "Play Console Testing",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg",
      },
    ],
  },
  "ai-web-studio": {
    slug: "ai-web-studio",
    subtitle: "AI Code Generator · Web Application",
    title: "AI Web",
    highlight: "Studio",
    tagline:
      "An AI-powered webpage designer and code generator that transforms natural language prompts into clean, responsive HTML/CSS/JS web layouts with live preview.",
    image: `${base}assets/website.png`,
    github: "https://github.com/fz-shaik/Ai-webpage-designer",
    readmeIntro:
      "AI Web Studio is an interactive web application that enables developers and designers to generate, preview, and export modern webpage code using AI.",
    readmeBullets: [
      {
        label: "Prompt-to-Code:",
        text: "Generates structured HTML, CSS, and JavaScript from natural language descriptions.",
      },
      {
        label: "Live Preview:",
        text: "Instant visual rendering of generated components and full-page layouts.",
      },
      {
        label: "Clean UI:",
        text: "Modern, responsive workspace built for rapid web prototyping.",
      },
      {
        label: "Export Ready:",
        text: "Copy or download generated code snippets directly for use in projects.",
      },
    ],
    features: [
      {
        icon: Cpu,
        title: "AI Webpage Generation",
        description:
          "Converts user prompts into structured, semantic webpage layouts in seconds.",
      },
      {
        icon: Eye,
        title: "Real-Time Live Preview",
        description:
          "Preview generated designs immediately inside an interactive viewport.",
      },
      {
        icon: Code2,
        title: "Clean Code Output",
        description:
          "Produces readable, modular frontend code ready for customization.",
      },
      {
        icon: Terminal,
        title: "Developer-Friendly Workflow",
        description:
          "Streamlines UI prototyping and reduces boilerplate setup time.",
      },
    ],
    technologies: [
      {
        name: "React.js",
        role: "Frontend UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "JavaScript",
        role: "Core Logic",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "HTML5",
        role: "Markup",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        role: "Styling",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
    ],
  },
  "personal-portfolio": {
    slug: "personal-portfolio",
    subtitle: "Personal Website · Jun 2025 – Jul 2025",
    title: "Personal",
    highlight: "Portfolio",
    tagline:
      "A responsive, interactive personal portfolio website showcasing technical skills, 3D visuals, projects, education, certifications, and experience.",
    image: `${base}assets/portfolio_preview.png`,
    github: "https://github.com/fz-shaik/My_Portfolio",
    liveUrl: "https://fz-shaik.github.io/My_Portfolio/",
    readmeIntro:
      "My Personal Portfolio is a modern React + TypeScript web application designed to present my full-stack engineering journey with smooth animations and interactive UI.",
    readmeBullets: [
      {
        label: "Frontend Stack:",
        text: "Built with React.js, TypeScript, Tailwind CSS, and Framer Motion.",
      },
      {
        label: "Interactive 3D & Theme:",
        text: "Features a 3D lanyard card, pull-cord theme lamp (Dark/Light mode), and 3D tech sphere.",
      },
      {
        label: "Showcase & Resume:",
        text: "Includes filterable project/certificate tabs and an integrated printable PDF resume modal.",
      },
      {
        label: "CI/CD Deployment:",
        text: "Automatically built and deployed to GitHub Pages via GitHub Actions.",
      },
    ],
    features: [
      {
        icon: Layout,
        title: "Responsive Modern Layout",
        description:
          "Adapts cleanly across desktop, tablet, and mobile viewports with smooth scrolling.",
      },
      {
        icon: Palette,
        title: "Interactive Theme Lamp",
        description:
          "Custom pull-cord lamp in the navbar to switch seamlessly between Dark and Light modes.",
      },
      {
        icon: Globe,
        title: "Project & Certificate Showcase",
        description:
          "Tabbed showcase for projects, certifications, internships, and education credentials.",
      },
      {
        icon: Rocket,
        title: "Automated GitHub Actions",
        description:
          "Continuous deployment pipeline publishing updates directly to GitHub Pages.",
      },
    ],
    technologies: [
      {
        name: "React.js",
        role: "Frontend UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "TypeScript",
        role: "Type Safety",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
      {
        name: "Tailwind CSS",
        role: "Styling",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "GitHub Actions",
        role: "CI/CD",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
      },
    ],
  },
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isLight } = useTheme();
  const project = slug ? PROJECTS[slug] : undefined;

  if (!project) {
    return (
      <main
        className={`min-h-screen flex flex-col items-center justify-center px-6 ${
          isLight ? "bg-white text-zinc-900" : "bg-black text-white"
        }`}
      >
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#36bcf7] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen transition-colors duration-500 ${
        isLight ? "bg-white text-zinc-900" : "bg-black text-white"
      }`}
    >
      {/* Hero Banner */}
      <section
        className={`relative overflow-hidden border-b px-6 sm:px-10 md:px-16 py-14 md:py-20 transition-colors duration-500 ${
          isLight
            ? "bg-zinc-50 text-zinc-900 border-zinc-200"
            : "bg-zinc-950 text-white border-white/10"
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
        <div className="max-w-5xl mx-auto relative z-10 pt-6 sm:pt-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              className={`inline-block text-xs font-bold uppercase tracking-[0.25em] mb-3 ${
                isLight ? "text-sky-600" : "text-[#36bcf7]"
              }`}
            >
              {project.subtitle}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
              {project.title}{" "}
              <span className={isLight ? "text-sky-600" : "text-[#36bcf7]"}>
                {project.highlight}
              </span>
            </h1>
            <p
              className={`text-base sm:text-lg max-w-2xl leading-relaxed mb-8 ${
                isLight ? "text-zinc-600" : "text-zinc-300"
              }`}
            >
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg hover:-translate-y-0.5 ${
                    isLight
                      ? "bg-zinc-900 text-white hover:bg-zinc-800"
                      : "bg-[#36bcf7] text-black hover:bg-white"
                  }`}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Host
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                  isLight
                    ? "border-zinc-300 text-zinc-900 hover:bg-zinc-900 hover:text-white"
                    : "border-white/25 text-white hover:bg-white hover:text-black"
                }`}
              >
                <FaGithub className="w-4 h-4" />
                GitHub Repository
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Preview Image */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`rounded-2xl overflow-hidden border shadow-2xl ${
            isLight ? "border-zinc-200 bg-zinc-50" : "border-white/15 bg-zinc-900"
          }`}
        >
          <img
            src={project.image}
            alt={`${project.title} ${project.highlight}`}
            className="w-full max-h-[480px] object-cover"
          />
        </motion.div>
      </section>

      {/* About Project (README Style) */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-14">
        <div
          className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] mb-2 ${
            isLight ? "text-sky-600" : "text-[#36bcf7]"
          }`}
        >
          <Layers className="w-4 h-4" />
          README.md
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
          About the Project
        </h2>
        <div
          className={`space-y-3 text-sm sm:text-base leading-relaxed max-w-3xl ${
            isLight ? "text-zinc-700" : "text-zinc-300"
          }`}
        >
          <p>{project.readmeIntro}</p>
          <ul className="list-disc pl-5 space-y-1.5">
            {project.readmeBullets.map((b) => (
              <li key={b.label}>
                <strong>{b.label}</strong> {b.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key Functionalities (Borderless) */}
      <section
        className={`py-14 px-6 sm:px-10 border-y ${
          isLight
            ? "bg-zinc-50 border-zinc-200"
            : "bg-zinc-950 border-white/10"
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-8">
            Key Functionalities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {project.features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      isLight
                        ? "bg-sky-100 text-sky-600"
                        : "bg-[#36bcf7]/15 text-[#36bcf7]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1">{feat.title}</h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? "text-zinc-600" : "text-zinc-400"
                      }`}
                    >
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">
          Technologies Used
        </h2>
        <div className="flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <div
              key={tech.name}
              className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:border-[#36bcf7] ${
                isLight
                  ? "bg-zinc-50 border-zinc-200"
                  : "bg-zinc-900 border-white/15"
              }`}
            >
              <img
                src={tech.icon}
                alt={`${tech.name} icon`}
                className="w-5 h-5 object-contain"
              />
              <span className="text-sm font-semibold">{tech.name}</span>
              <span
                className={`text-[11px] ${
                  isLight ? "text-zinc-500" : "text-zinc-400"
                }`}
              >
                · {tech.role}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
