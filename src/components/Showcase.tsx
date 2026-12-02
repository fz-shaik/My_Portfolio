import { useState, useRef, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useTheme } from "@/context/ThemeContext";
import ResumeModal from "./ResumeModal";

const techStack = [
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26", color: "#E34F26" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/1572B6", color: "#1572B6" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#F7DF1E" },
  { name: "SpringBoot", icon: "https://cdn.simpleicons.org/springboot/6DB33F", color: "#6DB33F" },
  { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", color: "#FFFFFF", invertInLight: true },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", color: "#339933" },
  { name: "Tailwind", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#06B6D4" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", color: "#ED8B00" },
  { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/FFCA28", color: "#FFCA28" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032", color: "#F05032" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF", color: "#FFFFFF", invertInLight: true },
  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/FFFFFF", color: "#FFFFFF", invertInLight: true },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1", color: "#4479A1" },
  { name: "Flutter", icon: "https://cdn.simpleicons.org/flutter/02569B", color: "#02569B" },
];

const projects = [
  {
    tech: "web development-VAHAAN BAZAAR",
    thumbnail: import.meta.env.BASE_URL + "assets/vahaan_bazaar.jpg",
    github: "https://github.com/fz-shaik/Vahaan_Bazaar",
    detailPath: "/project/vahaan-bazaar",
  },
  {
    tech: "APP DEVELOPMENT -TOURIST APP",
    thumbnail: import.meta.env.BASE_URL + "assets/tourist_app.png",
    github: "https://github.com/fz-shaik/Tourist-App",
    detailPath: "/project/tourist-app",
  },
  {
    tech: "AI Web Studio-code generator",
    thumbnail: import.meta.env.BASE_URL + "assets/website.png",
    github: "https://github.com/fz-shaik/Ai-webpage-designer",
    detailPath: "/project/ai-web-studio",
  },
  {
    tech: "PERSONAL PORTFOLIO WEBSITE",
    thumbnail: import.meta.env.BASE_URL + "assets/portfolio_preview.png",
    github: "https://github.com/fz-shaik/My_Portfolio",
    detailPath: "/project/personal-portfolio",
  },
];

const base = import.meta.env.BASE_URL;

const certificates = [
  {
    title: "Google Cloud",
    tech: "Generative AI",
    thumbnail: `${base}assets/gcp_cert.png`,
    pdf: `${base}certificates/gen_ai_certificate.pdf`,
  },
  {
    title: "NPTEL",
    tech: "Internet of Things",
    thumbnail: `${base}assets/nptel_cert.png`,
    pdf: `${base}certificates/nptel_certificate.pdf`,
  },
  {
    title: "HACKTHON CERTIFICATE",
    tech: "HacXLerate",
    thumbnail: `${base}assets/hackathon_cert.png`,
    pdf: `${base}certificates/hackathon_certificate.pdf`,
  },
  {
    title: "WEB DEVELOPMENT FOR BEGINNERS",
    tech: "Simplilearn",
    thumbnail: `${base}assets/web_dev_cert.png`,
    pdf: `${base}certificates/web_development_for_beginners.pdf`,
  },
  {
    title: "INTRODUCTION TO FRONTEND DEVELOPMENT",
    tech: "Simplilearn",
    thumbnail: `${base}assets/frontend_dev_cert.png`,
    pdf: `${base}certificates/introduction_to_frontend_development.pdf`,
  },
];

const internships = [
  {
    title: "Intern Certificate",
    tech: "Java Full Stack",
    thumbnail: `${base}assets/datavalley_cert.png`,
    pdf: `${base}certificates/datavalley.pdf`,
  },
];

const education = [
  {
    title: "10th (SSC)",
    tech: "St. Joseph's High School",
    thumbnail: `${base}assets/ssc_cert.jpg`,
    pdf: `${base}certificates/ssc_certificate.pdf`,
  },
  {
    title: "INTERMEDIATE",
    tech: "Sri Chaitanya Junior College",
    thumbnail: `${base}assets/intermediate_cert.jpg`,
    pdf: `${base}certificates/intermediate_certificate.pdf`,
  },
];

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const Spinner = () => (
  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
    <path
      d="M12 2v4m0 12v4m10-10h-4M6 12H2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

function ProjectCard({ item, isLight }: { item: (typeof projects)[0] & { detailPath?: string }; isLight: boolean }) {
  const thumbnailContent = (
    <div className={`relative h-48 overflow-hidden ${isLight ? "bg-zinc-100" : "bg-white/5"} ${item.detailPath ? "cursor-pointer" : ""}`}>
      <img
        src={item.thumbnail}
        alt={item.tech}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />
    </div>
  );

  return (
    <div
      className={`group relative rounded-2xl border overflow-hidden transition-all duration-500 hover:-translate-y-2 backdrop-blur-md ${isLight
        ? "border-zinc-200 bg-white hover:border-zinc-300 shadow-md shadow-zinc-200/70 hover:shadow-xl"
        : "border-white/15 bg-white/[0.06] hover:border-white/25 hover:shadow-2xl hover:shadow-white/10"
        }`}
      style={{ backdropFilter: "blur(20px)" }}
    >
      {item.detailPath ? (
        <Link to={item.detailPath} className="block">
          {thumbnailContent}
        </Link>
      ) : (
        thumbnailContent
      )}
      <div className="p-5 flex items-center justify-between gap-2 overflow-hidden">
        <span
          className={`text-[10px] uppercase tracking-[0.2em] font-mono whitespace-nowrap truncate ${isLight ? "text-zinc-600" : "text-white/40"
            }`}
        >
          {item.tech}
        </span>
        <a
          href={item.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 active:scale-95 ${isLight
            ? "bg-zinc-100 border-zinc-300 text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900"
            : "bg-white/5 border-white/15 text-white/60 hover:bg-white/10 hover:text-white hover:border-white/30"
            }`}
        >
          <GithubIcon />
        </a>
      </div>
    </div>
  );
}

function CertCard({ item, isLight }: { item: typeof certificates[0]; isLight: boolean }) {
  const [downloading, setDownloading] = useState(false);

  const handleOpen = () => {
    setDownloading(true);
    window.open(item.pdf, "_blank");
    setTimeout(() => setDownloading(false), 500);
  };

  return (
    <div
      className={`group relative rounded-2xl border overflow-hidden transition-all duration-500 hover:-translate-y-2 backdrop-blur-md ${isLight
        ? "border-zinc-200 bg-white hover:border-zinc-300 shadow-md shadow-zinc-200/70 hover:shadow-xl"
        : "border-white/15 bg-white/[0.06] hover:border-white/25 hover:shadow-2xl hover:shadow-white/10"
        }`}
      style={{ backdropFilter: "blur(20px)" }}
    >
      <div className={`relative h-48 overflow-hidden ${isLight ? "bg-zinc-100" : "bg-white/5"}`}>
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-semibold text-sm leading-snug line-clamp-2">{item.title}</p>
        </div>
      </div>
      <div className="px-5 py-4 flex items-center justify-between">
        <span
          className={`text-[10px] uppercase tracking-[0.25em] font-mono ${isLight ? "text-zinc-600" : "text-white/40"
            }`}
        >
          {item.tech}
        </span>
        <button
          onClick={handleOpen}
          className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 active:scale-95 ${isLight
            ? "bg-zinc-100 border-zinc-300 text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900"
            : "bg-white/5 border-white/15 text-white/60 hover:bg-white/10 hover:text-white hover:border-white/30"
            }`}
        >
          {downloading ? <Spinner /> : <ExternalLinkIcon />}
        </button>
      </div>
    </div>
  );
}

// ─── 3D Dome Sphere Tech Stack ────────────────────────────────────────────────
function TechGrid({ isLight }: { isLight: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const rotX = useRef(0.3);
  const rotY = useRef(0);
  const velX = useRef(0);
  const velY = useRef(0.004);
  const isDragging = useRef(false);
  const lastMX = useRef(0);
  const lastMY = useRef(0);
  const dragVX = useRef(0);
  const dragVY = useRef(0);
  const rafId = useRef<number | undefined>(undefined);
  const itemEls = useRef<HTMLDivElement[]>([]);

  const RADIUS = 160;
  const n = techStack.length;

  // Fibonacci sphere positions
  const positions = useRef<{ x: number; y: number; z: number }[]>([]);
  useEffect(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    positions.current = Array.from({ length: n }, (_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });
  }, []);

  function project(pos: { x: number; y: number; z: number }, rx: number, ry: number) {
    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    const x1 = pos.x * cosY - pos.z * sinY;
    const z1 = pos.x * sinY + pos.z * cosY;
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    const y2 = pos.y * cosX - z1 * sinX;
    const z2 = pos.y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  }

  useEffect(() => {
    const els = itemEls.current;

    function render() {
      if (!isDragging.current) {
        rotY.current += velY.current;
        rotX.current += velX.current;
        velX.current *= 0.97;
        velY.current = velY.current * 0.99 + 0.004 * 0.01;
        if (rotX.current > 0.6) velX.current -= 0.0005;
        if (rotX.current < -0.1) velX.current += 0.0005;
      }

      const projected = positions.current.map((pos, i) => ({
        el: els[i],
        p: project(pos, rotX.current, rotY.current),
      }));

      projected
        .slice()
        .sort((a, b) => a.p.z - b.p.z)
        .forEach(({ el, p }, idx) => {
          if (!el) return;
          const x = p.x * RADIUS + 210 - 36;
          const y = p.y * RADIUS + 210 - 36;
          const depth = (p.z + 1) / 2;
          const opacity = 0.25 + depth * 0.75;
          const scale = 0.55 + depth * 0.55;
          el.style.cssText = `position:absolute;left:${x}px;top:${y}px;opacity:${opacity};transform:scale(${scale});z-index:${idx};width:72px;height:72px;`;
        });

      rafId.current = requestAnimationFrame(render);
    }

    rafId.current = requestAnimationFrame(render);
    return () => { if (rafId.current) cancelAnimationFrame(rafId.current); };
  }, []);

  // Mouse events
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMX.current = e.clientX;
    lastMY.current = e.clientY;
    dragVX.current = 0;
    dragVY.current = 0;
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastMX.current;
      const dy = e.clientY - lastMY.current;
      dragVX.current = dy * 0.005;
      dragVY.current = dx * 0.005;
      rotX.current += dragVX.current;
      rotY.current += dragVY.current;
      lastMX.current = e.clientX;
      lastMY.current = e.clientY;
    };
    const onMouseUp = () => {
      if (isDragging.current) {
        velX.current = dragVX.current;
        velY.current = dragVY.current || 0.004;
        isDragging.current = false;
      }
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  // Touch events
  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    lastMX.current = e.touches[0].clientX;
    lastMY.current = e.touches[0].clientY;
    dragVX.current = 0;
    dragVY.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const dx = e.touches[0].clientX - lastMX.current;
    const dy = e.touches[0].clientY - lastMY.current;
    dragVX.current = dy * 0.005;
    dragVY.current = dx * 0.005;
    rotX.current += dragVX.current;
    rotY.current += dragVY.current;
    lastMX.current = e.touches[0].clientX;
    lastMY.current = e.touches[0].clientY;
  };
  const onTouchEnd = () => {
    velX.current = dragVX.current;
    velY.current = dragVY.current || 0.004;
    isDragging.current = false;
  };

  return (
    <div className="space-y-4">
      {/* Decorative header */}
      <div className="flex items-center justify-center gap-4">
        <div
          className={`h-px w-14 bg-gradient-to-r from-transparent ${isLight ? "to-zinc-400" : "to-white/60"
            }`}
        />
        <span
          className={`text-[18px] uppercase tracking-[0.5em] font-mono whitespace-nowrap font-bold ${isLight
            ? "text-zinc-900"
            : "text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.6)]"
            }`}
        >
          STACK TECHNOLOGY
        </span>
        <div
          className={`h-px w-14 bg-gradient-to-l from-transparent ${isLight ? "to-zinc-400" : "to-white/60"
            }`}
        />
      </div>

      {/* Dome sphere */}
      <div
        ref={containerRef}
        className="relative w-full flex items-center justify-center select-none"
        style={{ height: "460px", cursor: "grab" }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isLight
              ? "radial-gradient(ellipse at center, rgba(0,0,0,0.04) 0%, transparent 70%)"
              : "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)",
          }}
        />

        {/* Scene */}
        <div
          ref={sceneRef}
          className="relative"
          style={{ width: "420px", height: "420px" }}
        >
          {techStack.map((tech, i) => (
            <div
              key={tech.name}
              ref={(el) => { if (el) itemEls.current[i] = el; }}
              style={{ position: "absolute", width: 72, height: 72 }}
            >
              <div
                className="w-full h-full rounded-[18px] flex flex-col items-center justify-center gap-[5px] transition-[border-color] duration-200 hover:scale-110"
                style={{
                  border: isLight
                    ? "1px solid rgba(0,0,0,0.12)"
                    : "1px solid rgba(255,255,255,0.12)",
                  background: isLight
                    ? "rgba(255,255,255,0.88)"
                    : "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(12px)",
                  boxShadow: isLight
                    ? `0 8px 20px -8px rgba(0,0,0,0.18)`
                    : `0 0 20px -8px ${tech.color}55`,
                  transition: "transform 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = isLight
                    ? "rgba(0,0,0,0.35)"
                    : "rgba(255,255,255,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = isLight
                    ? "rgba(0,0,0,0.12)"
                    : "rgba(255,255,255,0.12)";
                }}
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  loading="lazy"
                  style={{
                    width: 30,
                    height: 30,
                    objectFit: "contain",
                    filter: isLight && tech.invertInLight ? "invert(1)" : "none",
                  }}
                />
                <span
                  style={{
                    fontSize: 9,
                    color: isLight ? "rgba(24,24,27,0.75)" : "rgba(255,255,255,0.5)",
                    fontFamily: "monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  {tech.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fade edge overlay */}
        <div
          className="absolute inset-0 pointer-events-none rounded-full"
          style={{
            boxShadow: isLight
              ? "inset 0 0 70px 30px rgba(255,255,255,0.85)"
              : "inset 0 0 80px 40px rgba(0,0,0,0.7)",
          }}
        />
      </div>
    </div>
  );
}
// ─── Skills & Knowledge Section ──────────────────────────────────────────────
function SkillsAndKnowledgeSection({ isLight }: { isLight: boolean }) {
  const skillCategories = [
    {
      index: "01",
      title: "CONCEPTS",
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      skills: ["Data Structures & Algorithms", "OOP", "DBMS"],
    },
    {
      index: "02",
      title: "FULLSTACK DEVELOPMENT",
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      skills: ["Java", "HTML", "SpringBoot", "React.js", "Node.js", "Tailwind CSS"],
    },
    {
      index: "03",
      title: "DATABASES & TOOLS",
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
      skills: ["MySQL", "MongoDB", "REST APIs", "Git & GitHub"],
    },
  ];

  return (
    <div className="w-full relative">
      {/* Section eyebrow label */}
      <div className="flex items-center justify-start gap-4 mb-8">
        <div
          className={`h-px w-14 bg-gradient-to-r from-transparent ${isLight ? "to-zinc-400" : "to-white/60"
            }`}
        />
        <span
          className={`text-[18px] font-mono uppercase tracking-[0.5em] font-bold whitespace-nowrap ${isLight
            ? "text-zinc-900"
            : "text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.6)]"
            }`}
        >
          Skills &amp; Knowledge
        </span>
        <div
          className={`h-px w-14 bg-gradient-to-l from-transparent ${isLight ? "to-zinc-400" : "to-white/60"
            }`}
        />
      </div>

      {/* 3-column grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10"
        style={{ opacity: 1 }}
      >
        {skillCategories.map((cat, idx) => (
          <div
            key={idx}
            className="flex flex-col opacity-0"
            style={{
              animation: `fadeSlideUp 0.55s ease ${0.1 + idx * 0.12}s forwards`,
            }}
          >
            {/* Category header */}
            <div className="flex items-center gap-2 mb-1">
              <span
                className={isLight ? "text-zinc-500" : "text-white/60"}
                style={{ transform: "scale(0.85)", transformOrigin: "left center" }}
              >
                {cat.icon}
              </span>
              <span
                className={`text-[11px] font-mono uppercase tracking-[0.28em] font-bold ${isLight ? "text-zinc-900" : "text-white/85"
                  }`}
              >
                {cat.title}
              </span>
            </div>

            {/* Thin separator */}
            <div
              className={`w-full h-px mb-5 ${isLight ? "bg-zinc-200" : "bg-white/15"
                }`}
            />

            {/* Skill list */}
            <ul className="flex flex-col gap-[10px]">
              {cat.skills.map((skill, sIdx) => (
                <li
                  key={sIdx}
                  className="group/skill flex items-center gap-2.5 cursor-default select-none"
                >
                  {/* Dot indicator */}
                  <span
                    className={`flex-shrink-0 w-[3px] h-[3px] rounded-full transition-all duration-300 group-hover/skill:scale-125 ${isLight
                      ? "bg-zinc-400 group-hover/skill:bg-zinc-900"
                      : "bg-white/40 group-hover/skill:bg-white"
                      }`}
                  />
                  <span
                    className={`text-sm font-normal tracking-wide transition-colors duration-300 ${isLight
                      ? "text-zinc-700 group-hover/skill:text-zinc-950"
                      : "text-white/80 group-hover/skill:text-white"
                      }`}
                  >
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
// ─────────────────────────────────────────────────────────────────────────────

type TabId = "projects" | "certificates" | "internships" | "education";

const tabs: { id: TabId; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "internships", label: "Internship Certificate" },
  { id: "education", label: "Education Certificate" },
];

export default function ShowcaseSection() {
  const { isLight } = useTheme();
  const [active, setActive] = useState<TabId>("projects");
  const [showResume, setShowResume] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const switchTab = useCallback(
    (id: TabId) => {
      if (id === active) return;
      setActive(id);
      setAnimKey((k) => k + 1);
    },
    [active]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) < 50) return;
    const order = tabs.map((t) => t.id);
    const idx = order.indexOf(active);
    if (dx < 0 && idx < order.length - 1) switchTab(order[idx + 1]);
    if (dx > 0 && idx > 0) switchTab(order[idx - 1]);
    touchStartX.current = null;
  };

  const activePillLeft =
    active === "projects"
      ? "8px"
      : active === "certificates"
        ? "calc(25% + 4px)"
        : active === "internships"
          ? "calc(50% + 0px)"
          : "calc(75% - 4px)";

  return (
    <section
      className={`relative w-full min-h-[85vh] md:min-h-screen overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 py-0 md:py-12 -mt-16 sm:mt-0 md:mt-12 transition-colors duration-500 ${isLight ? "bg-white text-zinc-900" : "bg-black text-white"
        }`}
    >
      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto">
        {/* Skills & Tech Stack Section (Skills & Knowledge + STACK TECHNOLOGY) */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 md:mb-24">
          {/* Left Side: Skills & Knowledge */}
          <div className="lg:col-span-8 w-full lg:-ml-6">
            <SkillsAndKnowledgeSection isLight={isLight} />
          </div>

          {/* Right Side: Tech Stack 3D Globe */}
          <div className="lg:col-span-4 w-full flex justify-center lg:justify-end">
            <div className="relative scale-90 sm:scale-95 md:scale-100 origin-center lg:origin-right">
              <TechGrid isLight={isLight} />
            </div>
          </div>
        </div>

        {/* Certification Showcase Section */}
        {/* Label */}
        <div className="relative flex items-center justify-center gap-4 mb-5 opacity-0 animate-[fadeSlideDown_0.8s_ease_forwards]">
          <div className="relative overflow-hidden">
            <div className={`w-10 h-px ${isLight ? "bg-zinc-300" : "bg-white/20"}`} />
            <div
              className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${isLight ? "via-zinc-700" : "via-white/80"
                }`}
            />
          </div>
          <span
            className={`text-[10px] uppercase tracking-[0.45em] font-mono ${isLight ? "text-zinc-500" : "text-white/35"
              }`}
          >
            Showcase
          </span>
          <div className="relative overflow-hidden">
            <div className={`w-10 h-px ${isLight ? "bg-zinc-300" : "bg-white/20"}`} />
            <div
              className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${isLight ? "via-zinc-700" : "via-white/80"
                }`}
            />
          </div>
        </div>

        {/* Heading */}
        <div className="relative overflow-hidden mb-12">
          <h1
            className={`text-center font-black tracking-tight leading-none opacity-0 whitespace-nowrap animate-[headingReveal_1s_cubic-bezier(0.22,1,0.36,1)_0.15s_forwards] ${isLight
              ? "text-zinc-900 drop-shadow-[0_0_20px_rgba(0,0,0,0.08)]"
              : "text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              }`}
            style={{ fontSize: "clamp(32px,6vw,80px)" }}
          >
            <span
              className={`inline-block bg-gradient-to-b bg-clip-text text-transparent ${isLight
                ? "from-zinc-950 via-zinc-800 to-zinc-500"
                : "from-white via-white to-white/45"
                }`}
            >
              Certification Showcase
            </span>
          </h1>
        </div>

        {/* Tab Switcher */}
        <div
          className={`relative flex items-center p-1.5 rounded-full border mb-14 w-full max-w-md opacity-0 animate-[fadeSlideUp_0.6s_ease_0.3s_forwards] ${isLight
            ? "border-zinc-300 bg-zinc-100 shadow-lg shadow-zinc-200/70"
            : "border-white/20 bg-white/[0.08] shadow-2xl shadow-black/40"
            }`}
          style={{ backdropFilter: "blur(30px)" }}
        >
          <div
            className={`absolute top-1.5 bottom-1.5 rounded-full border transition-[left] duration-300 ease-out ${isLight
              ? "bg-white border-zinc-300 shadow-md shadow-zinc-300/60"
              : "bg-white/20 border-white/40 shadow-xl shadow-white/10"
              }`}
            style={{
              width: "calc(25% - 4px)",
              left: activePillLeft,
              backdropFilter: "blur(15px)",
            }}
          />
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className="relative z-10 flex-1 h-12 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 cursor-pointer"
            >
              <span
                className={
                  active === tab.id
                    ? isLight
                      ? "text-zinc-950 font-semibold"
                      : "text-white font-semibold"
                    : isLight
                      ? "text-zinc-500 hover:text-zinc-800"
                      : "text-white/35 hover:text-white/60"
                }
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Content area with swipe */}
        <div
          key={animKey}
          className="w-full opacity-0 animate-[contentIn_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {active === "projects" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {projects.map((item, i) => (
                <div
                  key={i}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <ProjectCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

          {active === "certificates" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {certificates.map((item, i) => (
                <div
                  key={i}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <CertCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

          {active === "internships" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {internships.map((item, i) => (
                <div
                  key={i}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <CertCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

          {active === "education" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {education.map((item, i) => (
                <div
                  key={i}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <CertCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

        </div>

        {/* ─── MY RESUME SECTION ──────────────────────────────────────── */}
        <div className="w-full max-w-4xl mx-auto mt-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div
              className={`h-px w-12 bg-gradient-to-r from-transparent ${isLight ? "to-zinc-400" : "to-white/50"
                }`}
            />
            <span
              className={`text-xs font-mono uppercase tracking-[0.3em] font-semibold ${isLight ? "text-zinc-600" : "text-[#36bcf7]"
                }`}
            >
              My Resume
            </span>
            <div
              className={`h-px w-12 bg-gradient-to-l from-transparent ${isLight ? "to-zinc-400" : "to-white/50"
                }`}
            />
          </div>

          <div className="relative py-4 flex flex-col md:flex-row-reverse items-center justify-center gap-8 md:gap-14">
            {/* Small-resolution tilted miniature Resume Preview (Right Side) */}
            <Link
              to="/resume"
              title="Click to open full resume"
              className={`relative w-40 sm:w-44 h-52 sm:h-56 shrink-0 rounded-xl bg-white text-zinc-900 p-3 border border-zinc-300 overflow-hidden cursor-pointer rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 select-none text-[5.5px] leading-[1.35] font-serif block ${isLight
                ? "shadow-[0_18px_40px_rgba(0,0,0,0.16)]"
                : "shadow-[0_0_35px_rgba(54,188,247,0.28)]"
                }`}
            >
              <div className="text-center border-b border-zinc-800 pb-1 mb-1.5">
                <div className="font-bold text-[7px] tracking-wider uppercase font-sans">
                  SHAIK MOHAMMED FAYAZ
                </div>
                <div className="text-[4.8px] text-zinc-600 font-sans">
                  mfshaik03@gmail.com | +91 9182622928 | Hyderabad, India
                </div>
              </div>
              <div className="font-bold text-[5.5px] uppercase border-b border-zinc-400 mb-0.5 font-sans">
                Professional Summary
              </div>
              <p className="text-zinc-700 mb-1.5 line-clamp-3">
                Driven Computer Science Engineering student with strong foundations in DSA and OOP. Proficient in Java, Spring Boot, React.js, MySQL, and REST APIs.
              </p>
              <div className="font-bold text-[5.5px] uppercase border-b border-zinc-400 mb-0.5 font-sans">
                Skills
              </div>
              <p className="text-zinc-700 mb-1.5">
                Java, C, React.js, Spring Boot, MySQL, MongoDB, Git, Vercel
              </p>
              <div className="font-bold text-[5.5px] uppercase border-b border-zinc-400 mb-0.5 font-sans">
                Experience
              </div>
              <p className="font-bold text-zinc-800">Java Full Stack Intern — Datavalley</p>
              <p className="text-zinc-600 mb-1.5">May 2026 – July 2026</p>
              <div className="font-bold text-[5.5px] uppercase border-b border-zinc-400 mb-0.5 font-sans">
                Projects
              </div>
              <p className="text-zinc-700">Vahaan Bazaar · Personal Portfolio · Kondaveedu App</p>
              <div className="font-bold text-[5.5px] uppercase border-b border-zinc-400 mt-1.5 mb-0.5 font-sans">
                Education
              </div>
              <p className="text-zinc-700">B.Tech CSE — NEC (CGPA 8.5) · 2027</p>
            </Link>

            {/* Info & Action Buttons */}
            <div className="text-center md:text-left">
              <h3
                className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isLight ? "text-zinc-900" : "text-white"
                  }`}
              >
                My Resume
              </h3>
              <p
                className={`text-xs sm:text-sm mt-2 mb-6 max-w-md mx-auto md:mx-0 leading-relaxed ${isLight ? "text-zinc-600" : "text-white/65"
                  }`}
              >
                View my professional profile, technical expertise, and hands-on projects as I pursue opportunities in Java Full Stack Development.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  to="/resume"
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs uppercase font-bold tracking-wider transition-all duration-200 cursor-pointer active:scale-95 shadow-md ${isLight
                    ? "bg-zinc-900 text-white hover:bg-zinc-800"
                    : "bg-[#36bcf7] text-black hover:bg-white"
                    }`}
                >
                  <FileText className="w-4 h-4" />
                  Open
                </Link>
                <a
                  href="https://fz-shaik.github.io/Resume/mfshaik_resume.pdf"
                  download="Shaik_Mohammed_Fayaz_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border text-xs uppercase font-bold tracking-wider transition-all duration-200 cursor-pointer active:scale-95 ${isLight
                    ? "border-zinc-300 text-zinc-900 hover:bg-zinc-200"
                    : "border-white/25 text-white hover:bg-white/10"
                    }`}
                >
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>

        <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />

        {/* ─── TOOLS USED — Scrolling Marquee ─────────────────────────── */}
        <div className="w-full mt-16 md:mt-24">
          {/* Section label */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div
              className={`h-px w-14 bg-gradient-to-r from-transparent ${isLight ? "to-zinc-400" : "to-white/60"
                }`}
            />
            <span
              className={`text-[18px] uppercase tracking-[0.5em] font-mono whitespace-nowrap font-bold ${isLight
                ? "text-zinc-900"
                : "text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.6)]"
                }`}
            >
              Tools Used
            </span>
            <div
              className={`h-px w-14 bg-gradient-to-l from-transparent ${isLight ? "to-zinc-400" : "to-white/60"
                }`}
            />
          </div>

          {/* Marquee container */}
          <div className="relative w-full overflow-hidden py-4">
            {/* Fade edges */}
            <div
              className={`absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r to-transparent pointer-events-none ${isLight ? "from-white" : "from-black"
                }`}
            />
            <div
              className={`absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l to-transparent pointer-events-none ${isLight ? "from-white" : "from-black"
                }`}
            />

            {/* Scrolling track */}
            <div className="flex items-center gap-12 animate-[toolsMarquee_16s_linear_infinite] whitespace-nowrap w-max">
              {[...Array(4)].map((_, setIdx) => (
                <div key={setIdx} className="flex items-center gap-12">
                  {/* IntelliJ */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${isLight
                      ? "bg-zinc-100 border-zinc-200 hover:bg-zinc-200/80"
                      : "bg-white/[0.03] border-white/5 hover:bg-white/[0.08]"
                      }`}
                  >
                    <img
                      src="https://cdn.simpleicons.org/intellijidea/000000/FFFFFF"
                      alt="Intellij"
                      className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${isLight
                        ? "text-zinc-700 group-hover:text-zinc-950"
                        : "text-white/70 group-hover:text-white"
                        }`}
                    >
                      Intellij
                    </span>
                  </div>

                  {/* VS Code */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${isLight
                      ? "bg-zinc-100 border-zinc-200 hover:bg-zinc-200/80"
                      : "bg-white/[0.03] border-white/5 hover:bg-white/[0.08]"
                      }`}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
                      alt="VS Code"
                      className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${isLight
                        ? "text-zinc-700 group-hover:text-zinc-950"
                        : "text-white/70 group-hover:text-white"
                        }`}
                    >
                      VS Code
                    </span>
                  </div>

                  {/* Eclipse 3D */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${isLight
                      ? "bg-zinc-100 border-zinc-200 hover:bg-zinc-200/80"
                      : "bg-white/[0.03] border-white/5 hover:bg-white/[0.08]"
                      }`}
                  >
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg"
                      alt="Eclipse 3D"
                      className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${isLight
                        ? "text-zinc-700 group-hover:text-zinc-950"
                        : "text-white/70 group-hover:text-white"
                        }`}
                    >
                      Eclipse 3D
                    </span>
                  </div>

                  {/* Antigravity — rainbow A arch */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${isLight
                      ? "bg-zinc-100 border-zinc-200 hover:bg-zinc-200/80"
                      : "bg-white/[0.03] border-white/5 hover:bg-white/[0.08]"
                      }`}
                  >
                    <svg
                      className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
                      viewBox="0 0 100 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient id="agGrad" x1="50" y1="10" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#FF4500" />
                          <stop offset="30%" stopColor="#FF8C00" />
                          <stop offset="60%" stopColor="#4FC3F7" />
                          <stop offset="100%" stopColor="#1565C0" />
                        </linearGradient>
                      </defs>
                      {/* Left leg */}
                      <path
                        d="M10 90 Q18 45 50 15"
                        stroke="url(#agGrad)"
                        strokeWidth="11"
                        strokeLinecap="round"
                        fill="none"
                      />
                      {/* Right leg */}
                      <path
                        d="M50 15 Q82 45 90 90"
                        stroke="url(#agGrad)"
                        strokeWidth="11"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${isLight
                        ? "text-zinc-700 group-hover:text-zinc-950"
                        : "text-white/70 group-hover:text-white"
                        }`}
                    >
                      Antigravity
                    </span>
                  </div>

                  {/* Qoder — official lobe-icons SVG */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${isLight
                      ? "bg-zinc-100 border-zinc-200 hover:bg-zinc-200/80"
                      : "bg-white/[0.03] border-white/5 hover:bg-white/[0.08]"
                      }`}
                  >
                    <svg
                      className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
                      viewBox="0 0 100 100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Qoder "a" letter mark: white left curve, green right fill */}
                      <rect width="100" height="100" rx="18" fill="#000" />
                      {/* Left white arc */}
                      <path
                        d="M55 20 C30 20 18 36 18 55 C18 74 30 82 50 82 C58 82 65 79 70 74 L70 80 L82 80 L82 42 L70 42 L70 48 C65 38 58 34 55 20Z"
                        fill="white"
                      />
                      {/* Green right segment */}
                      <path
                        d="M70 48 C68 44 63 38 55 36 C46 34 38 40 36 50 C34 60 40 70 50 72 C60 74 68 68 70 60 Z"
                        fill="#22C55E"
                      />
                    </svg>
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${isLight
                        ? "text-zinc-700 group-hover:text-zinc-950"
                        : "text-white/70 group-hover:text-white"
                        }`}
                    >
                      Qoder
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes contentIn {
          from { opacity: 0; transform: translateY(32px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes headingReveal {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes lineMove {
          from { transform: translateX(-100%); }
          to   { transform: translateX(100%); }
        }
        @keyframes toolsMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
      `}</style>

    </section>
  );
}
