import { useEffect, useState, lazy, Suspense } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import WelcomeScreen from "@/components/WelcomeScreen";
import FrontendDeveloperSection from "@/components/FrontendDeveloperSection";
import Showcase from "./components/Showcase";
import ContactSection from "@/components/ContactSection";
import AnimatedComputerSetup from "./components/AnimatedComputerSetup";
import ThemeLamp from "@/components/ThemeLamp";
import { useTheme } from "@/context/ThemeContext";
import { Routes, Route } from "react-router-dom";
import About from "./pages/About";
import VahaanBazaar from "./pages/VahaanBazaar";
import ProjectDetail from "./pages/ProjectDetail";
import Resume from "./pages/Resume";

const BandCard = lazy(() => import("@/components/BandCard"));

const logos = ["| SOFTWARE ENGINEER |", "| FULLSTACK DEVELOPER |", "| WEB DEVELOPER |"];

const randomDots = Array.from({ length: 150 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const s2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
  const s3 = Math.sin(i * 45.164 + 12.989) * 18493.2931;
  const x = (s1 - Math.floor(s1)) * 100;
  const y = (s2 - Math.floor(s2)) * 100;
  const r = s3 - Math.floor(s3);
  return {
    id: i,
    left: `${x.toFixed(2)}%`,
    top: `${y.toFixed(2)}%`,
    size: r > 0.75 ? 3 : r > 0.4 ? 2 : 1.5,
    opacity: 0.25 + r * 0.55,
  };
});

export default function App() {
  const { isLight } = useTheme();
  const [showWelcome, setShowWelcome] = useState(true);
  const [time, setTime] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const text = "Shaik Mohammed Fayaz";
  const [displayed, setDisplayed] = useState("");


  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showWelcome || mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showWelcome, mobileMenu]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    function type() {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i < text.length) setTimeout(type, 110);
    }
    type();
  }, []);

  return (
    <Routes>
      <Route path="/" element={
        <div
          className={`relative min-h-screen overflow-x-clip transition-colors duration-500 ${isLight ? "bg-white text-zinc-900" : "bg-black text-white"
            }`}
        >
          {/* Randomly arranged stars / dots background */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
          >
            {randomDots.map((dot) => (
              <span
                key={dot.id}
                className={`absolute rounded-full transition-colors duration-500 ${
                  isLight ? "bg-black" : "bg-white"
                }`}
                style={{
                  left: dot.left,
                  top: dot.top,
                  width: `${dot.size}px`,
                  height: `${dot.size}px`,
                  opacity: dot.opacity,
                }}
              />
            ))}
          </div>
          <AnimatePresence>{showWelcome && <WelcomeScreen />}</AnimatePresence>

          <nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-5 backdrop-blur-xl border-b transition-colors duration-500 ${isLight
                ? "bg-white/85 border-zinc-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
                : "bg-black/80 border-white/10"
              }`}
          >
            <div className="flex items-center gap-3 min-w-0" />
            <ul
              className={`hidden md:flex items-center gap-10 text-xs tracking-widest uppercase transition-colors duration-500 ${isLight ? "text-zinc-600" : "text-white/70"
                }`}
            >
              <li
                onClick={() =>
                  document.getElementById("Home")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${isLight
                    ? "hover:text-zinc-950 after:bg-zinc-950"
                    : "hover:text-white after:bg-white"
                  }`}
              >
                Home
              </li>

              <li
                onClick={() =>
                  document.getElementById("about")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${isLight
                    ? "hover:text-zinc-950 after:bg-zinc-950"
                    : "hover:text-white after:bg-white"
                  }`}
              >
                About
              </li>

              <li
                onClick={() =>
                  document.getElementById("showcase")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${isLight
                    ? "hover:text-zinc-950 after:bg-zinc-950"
                    : "hover:text-white after:bg-white"
                  }`}
              >
                Showcase
              </li>

              <li
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${isLight
                    ? "hover:text-zinc-950 after:bg-zinc-950"
                    : "hover:text-white after:bg-white"
                  }`}
              >
                Contact
              </li>
            </ul>

            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
              <div
                className={`hidden min-[350px]:block text-[9px] md:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase transition-colors duration-500 ${isLight ? "text-zinc-600" : "text-white/70"
                  }`}
              >
                {time}
              </div>

              <ThemeLamp />

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                aria-label={mobileMenu ? "Close menu" : "Open menu"}
                className={`md:hidden z-50 transition-colors duration-300 ${isLight ? "text-zinc-900" : "text-white"
                  }`}
              >
                {mobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>


          {mobileMenu && (
            <div
              className={`fixed inset-0 z-40 backdrop-blur-xl flex flex-col items-center justify-center gap-10 uppercase tracking-[0.3em] text-sm md:hidden transition-colors duration-500 ${isLight ? "bg-white/95 text-zinc-900" : "bg-black/95 text-white"
                }`}
            >

              <div className="absolute top-28 text-center">
                <p
                  className={`text-[10px] tracking-[0.3em] mb-2 ${isLight ? "text-zinc-400" : "text-white/40"
                    }`}
                >
                  TIME
                </p>

                <h2 className="text-2xl tracking-widest font-semibold">
                  {time}
                </h2>
              </div>

              <button
                onClick={() => {
                  document.getElementById("Home")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setMobileMenu(false);
                }}
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${isLight ? "after:bg-zinc-900" : "after:bg-white"
                  }`}
              >
                Home
              </button>

              <button
                onClick={() => {
                  document.getElementById("about")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setMobileMenu(false);
                }}
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${isLight ? "after:bg-zinc-900" : "after:bg-white"
                  }`}
              >
                About
              </button>

              <button
                onClick={() => {
                  document.getElementById("showcase")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setMobileMenu(false);
                }}
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${isLight ? "after:bg-zinc-900" : "after:bg-white"
                  }`}
              >
                Showcase
              </button>

              <button
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setMobileMenu(false);
                }}
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${isLight ? "after:bg-zinc-900" : "after:bg-white"
                  }`}
              >
                Contact
              </button>

              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://github.com/fz-shaik"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${isLight
                      ? "bg-zinc-100 border-zinc-300 text-zinc-900 hover:bg-zinc-200"
                      : "bg-white/5 border-white/15 text-white hover:bg-white/15"
                    }`}
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://leetcode.com/u/shaik_mohammed_fayaz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-[#FFA116]/10 border border-[#FFA116]/30 text-[#FFA116] hover:bg-[#FFA116]/20 transition-all duration-200"
                >
                  <SiLeetcode size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/shaik-mohammed-fayaz-4448672b3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0A66C2]/10 border border-[#0A66C2]/30 text-[#0A66C2] hover:bg-[#0A66C2]/20 transition-all duration-200"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          )}

          <section
            id="Home"
            className={`relative w-full h-screen min-h-[640px] overflow-hidden transition-colors duration-500 ${isLight ? "bg-white text-zinc-900" : "bg-black text-white"
              }`}
          >
            {/* ANIMATED COMPUTER SETUP CONTAINER */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[50%] lg:w-[48%] h-[85%] max-h-[680px] z-20 pointer-events-auto flex items-center justify-center pr-2 md:pr-10">
              <AnimatedComputerSetup />
            </div>

            {/* TEXT OVERLAY */}
            <div className="relative z-10 w-full h-full flex flex-col justify-between px-6 md:px-12 pt-24 pb-10 pointer-events-none">
              <h1
                className={`font-sans font-extrabold tracking-tight leading-none text-[clamp(20px,3.8vw,52px)] whitespace-nowrap overflow-hidden transition-all duration-300 pointer-events-none select-none ${isLight ? "text-zinc-950" : "text-white"
                  }`}
              >
                {displayed || "\u00A0"}
                <span className="animate-pulse text-sky-500 font-mono ml-1">|</span>
              </h1>

              <div className="mt-8 md:mt-12 space-y-2 pointer-events-auto max-w-xl">
                <p
                  className={`text-left text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug font-[Poppins] font-semibold tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r animate-[shine_4s_linear_infinite] ${isLight
                      ? "from-zinc-950 via-zinc-500 to-zinc-950"
                      : "from-white via-white/70 to-white"
                    }`}
                >
                  Building Scalable Software Systems.
                </p>
                <p
                  className={`text-left text-xs sm:text-sm md:text-base font-mono tracking-widest flex items-center gap-2 transition-colors duration-500 ${isLight ? "text-zinc-700" : "text-white/70"
                    }`}
                >
                  <span className={`font-bold ${isLight ? "text-zinc-400" : "text-white/40"}`}>
                    &rarr;
                  </span>{" "}
                  Building modern web experiences
                </p>
                <p
                  className={`text-left text-xs sm:text-sm md:text-base font-mono tracking-widest flex items-center gap-2 transition-colors duration-500 ${isLight ? "text-zinc-700" : "text-white/70"
                    }`}
                >
                  <span className={`font-bold ${isLight ? "text-zinc-400" : "text-white/40"}`}>
                    &rarr;
                  </span>{" "}
                  Solving real-world problems with technology
                </p>
              </div>

              {/* Social Links — Horizontal Glass Pill Cards */}
              <div className="flex flex-wrap items-center gap-3 mt-6 pointer-events-auto">
                <a
                  href="https://github.com/fz-shaik"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border backdrop-blur-md text-xs sm:text-sm font-mono font-semibold tracking-wider transition-all duration-300 hover:-translate-y-0.5 ${isLight
                      ? "bg-zinc-100/90 border-zinc-300 text-zinc-900 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 shadow-sm"
                      : "bg-white/[0.06] border-white/15 text-white/90 hover:bg-white/15 hover:border-white/40 hover:text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    }`}
                >
                  <FaGithub size={16} />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://linkedin.com/in/shaik-mohammed-fayaz-4448672b3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-[#0A66C2]/40 bg-[#0A66C2]/10 backdrop-blur-md text-xs sm:text-sm font-mono font-semibold tracking-wider text-[#3898ff] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_15px_rgba(10,102,194,0.15)]"
                >
                  <FaLinkedin size={16} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://leetcode.com/u/shaik_mohammed_fayaz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-[#FFA116]/40 bg-[#FFA116]/10 backdrop-blur-md text-xs sm:text-sm font-mono font-semibold tracking-wider transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_15px_rgba(255,161,22,0.15)] ${isLight
                      ? "text-[#d97706] hover:bg-[#FFA116] hover:text-black hover:border-[#FFA116]"
                      : "text-[#FFA116] hover:bg-[#FFA116] hover:text-black hover:border-[#FFA116]"
                    }`}
                >
                  <SiLeetcode size={16} />
                  <span>LeetCode</span>
                </a>
              </div>

              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-auto pointer-events-none">
                <p
                  className={`relative text-sm sm:text-base lg:text-2xl leading-relaxed max-w-md font-[cursive] italic font-semibold tracking-wider pointer-events-auto transition-colors duration-500 ${isLight ? "text-zinc-900" : "text-white"
                    }`}
                >
                  PASSIONATE COMPUTER SCIENCE ENGINEERING STUDENT
                </p>

              </div>
            </div>
          </section>

          <div
            className={`border-t py-5 overflow-hidden transition-colors duration-500 ${isLight ? "bg-zinc-50 border-zinc-200" : "bg-black border-white/10"
              }`}
          >
            <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
              {[...logos, ...logos, ...logos].map((logo, i) => (
                <span
                  key={i}
                  className={`text-xs tracking-[0.3em] uppercase font-medium transition-colors duration-500 ${isLight ? "text-zinc-500" : "text-white/40"
                    }`}
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>


          <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 10s linear infinite;
        }
      `}</style>

          <section id="about">
            <FrontendDeveloperSection />
          </section>
          <section id="showcase">
            <Showcase />
          </section>
          <section id="contact">
            <ContactSection />
          </section>
        </div>
      }
      />

      <Route path="/about" element={<About />} />
      <Route path="/project/vahaan-bazaar" element={<VahaanBazaar />} />
      <Route path="/project/:slug" element={<ProjectDetail />} />
      <Route path="/resume" element={<Resume />} />
    </Routes>

  );
}