import { Menu, X } from "lucide-react";
import { useEffect, useState, lazy, Suspense } from "react";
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

const BandCard = lazy(() => import("@/components/BandCard"));

const logos = ["FAYAZ", "| SOFTWARE ", "ENGINEER |", "FULLSTACK", "DEVELOPER"];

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
          className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
            isLight ? "bg-white text-zinc-900" : "bg-black text-white"
          }`}
        >
          <AnimatePresence>{showWelcome && <WelcomeScreen />}</AnimatePresence>

          <nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-5 backdrop-blur-xl border-b transition-colors duration-500 ${
              isLight
                ? "bg-white/85 border-zinc-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
                : "bg-black/80 border-white/10"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`text-[10px] md:text-xs tracking-[0.18em] sm:tracking-[0.3em] uppercase font-medium truncate transition-colors duration-500 ${
                  isLight ? "text-zinc-700" : "text-white/70"
                }`}
              >
                SHAIK MOHAMMED FAYAZ
                <span className="hidden sm:inline"> · SOFTWARE ENGINEER</span>
              </span>
            </div>
            <ul
              className={`hidden md:flex items-center gap-10 text-xs tracking-widest uppercase transition-colors duration-500 ${
                isLight ? "text-zinc-600" : "text-white/70"
              }`}
            >
              <li
                onClick={() =>
                  document.getElementById("Home")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  isLight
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
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  isLight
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
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  isLight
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
                className={`relative transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  isLight
                    ? "hover:text-zinc-950 after:bg-zinc-950"
                    : "hover:text-white after:bg-white"
                }`}
              >
                Contact
              </li>
            </ul>

            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
              <div
                className={`hidden min-[350px]:block text-[9px] md:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase transition-colors duration-500 ${
                  isLight ? "text-zinc-600" : "text-white/70"
                }`}
              >
                {time}
              </div>

              <ThemeLamp />

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                aria-label={mobileMenu ? "Close menu" : "Open menu"}
                className={`md:hidden z-50 transition-colors duration-300 ${
                  isLight ? "text-zinc-900" : "text-white"
                }`}
              >
                {mobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>


          {mobileMenu && (
            <div
              className={`fixed inset-0 z-40 backdrop-blur-xl flex flex-col items-center justify-center gap-10 uppercase tracking-[0.3em] text-sm md:hidden transition-colors duration-500 ${
                isLight ? "bg-white/95 text-zinc-900" : "bg-black/95 text-white"
              }`}
            >

              <div className="absolute top-28 text-center">
                <p
                  className={`text-[10px] tracking-[0.3em] mb-2 ${
                    isLight ? "text-zinc-400" : "text-white/40"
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
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${
                  isLight ? "after:bg-zinc-900" : "after:bg-white"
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
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${
                  isLight ? "after:bg-zinc-900" : "after:bg-white"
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
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${
                  isLight ? "after:bg-zinc-900" : "after:bg-white"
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
                className={`relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:transition-all hover:after:w-full ${
                  isLight ? "after:bg-zinc-900" : "after:bg-white"
                }`}
              >
                Contact
              </button>

              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://github.com/fayaz777-fz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${
                    isLight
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
            className={`relative w-full h-screen min-h-[640px] overflow-hidden transition-colors duration-500 ${
              isLight ? "bg-white text-zinc-900" : "bg-black text-white"
            }`}
          >
            {/* ANIMATED COMPUTER SETUP CONTAINER */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[50%] lg:w-[48%] h-[85%] max-h-[680px] z-20 pointer-events-auto flex items-center justify-center pr-2 md:pr-10">
              <AnimatedComputerSetup />
            </div>

            {/* TEXT OVERLAY */}
            <div className="relative z-10 w-full h-full flex flex-col justify-between px-6 md:px-12 pt-24 pb-10 pointer-events-none">
              <h1
                className={`font-sans font-extrabold tracking-tight leading-none text-[clamp(20px,3.8vw,52px)] whitespace-nowrap overflow-hidden transition-all duration-300 pointer-events-none select-none ${
                  isLight ? "text-zinc-950" : "text-white"
                }`}
              >
                {displayed || "\u00A0"}
                <span className="animate-pulse text-sky-500 font-mono ml-1">|</span>
              </h1>

              <div className="mt-8 md:mt-12 space-y-2 pointer-events-auto max-w-xl">
                <p
                  className={`text-left text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug font-[Poppins] font-semibold tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r animate-[shine_4s_linear_infinite] ${
                    isLight
                      ? "from-zinc-950 via-zinc-500 to-zinc-950"
                      : "from-white via-white/70 to-white"
                  }`}
                >
                  Building Scalable Software Systems.
                </p>
                <p
                  className={`text-left text-xs sm:text-sm md:text-base font-mono tracking-widest flex items-center gap-2 transition-colors duration-500 ${
                    isLight ? "text-zinc-700" : "text-white/70"
                  }`}
                >
                  <span className={`font-bold ${isLight ? "text-zinc-400" : "text-white/40"}`}>
                    &rarr;
                  </span>{" "}
                  Building modern web experiences
                </p>
                <p
                  className={`text-left text-xs sm:text-sm md:text-base font-mono tracking-widest flex items-center gap-2 transition-colors duration-500 ${
                    isLight ? "text-zinc-700" : "text-white/70"
                  }`}
                >
                  <span className={`font-bold ${isLight ? "text-zinc-400" : "text-white/40"}`}>
                    &rarr;
                  </span>{" "}
                  Solving real-world problems with technology
                </p>
              </div>

              {/* Social Links Stack — 3 lines stacked vertically with labels */}
              <div className="flex flex-col gap-2.5 mt-5 pointer-events-auto">
                <a
                  href="https://github.com/fayaz777-fz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={`inline-flex items-center gap-3 text-xs sm:text-sm font-mono tracking-wider group transition-all duration-300 w-fit ${
                    isLight
                      ? "text-zinc-700 hover:text-zinc-950"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-full border group-hover:scale-105 transition-all duration-300 ${
                      isLight
                        ? "bg-zinc-100 border-zinc-300 group-hover:bg-zinc-200 group-hover:border-zinc-400"
                        : "bg-white/5 border-white/15 group-hover:bg-white/15 group-hover:border-white/30"
                    }`}
                  >
                    <FaGithub size={18} />
                  </span>
                  <span
                    className={`font-semibold group-hover:translate-x-0.5 transition-all duration-300 ${
                      isLight
                        ? "text-zinc-900 group-hover:text-black"
                        : "text-white/90 group-hover:text-white"
                    }`}
                  >
                    GitHub
                  </span>
                </a>

                <a
                  href="https://linkedin.com/in/shaik-mohammed-fayaz-4448672b3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono tracking-wider text-[#0A66C2]/90 hover:text-[#0A66C2] group transition-all duration-300 w-fit"
                >
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#0A66C2]/10 border border-[#0A66C2]/30 group-hover:bg-[#0A66C2]/20 group-hover:border-[#0A66C2]/50 group-hover:scale-105 transition-all duration-300">
                    <FaLinkedin size={18} />
                  </span>
                  <span className="font-semibold text-[#0A66C2] group-hover:translate-x-0.5 transition-all duration-300">
                    LinkedIn
                  </span>
                </a>

                <a
                  href="https://leetcode.com/u/shaik_mohammed_fayaz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono tracking-wider text-[#d97706] hover:text-[#FFA116] group transition-all duration-300 w-fit"
                >
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#FFA116]/10 border border-[#FFA116]/30 group-hover:bg-[#FFA116]/20 group-hover:border-[#FFA116]/50 group-hover:scale-105 transition-all duration-300">
                    <SiLeetcode size={16} />
                  </span>
                  <span
                    className={`font-semibold group-hover:translate-x-0.5 transition-all duration-300 ${
                      isLight ? "text-[#d97706]" : "text-[#FFA116]"
                    }`}
                  >
                    LeetCode
                  </span>
                </a>
              </div>

              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-auto pointer-events-none">
                <p
                  className={`relative text-sm sm:text-base lg:text-2xl leading-relaxed max-w-md font-[cursive] italic font-semibold tracking-wider pointer-events-auto transition-colors duration-500 ${
                    isLight ? "text-zinc-900" : "text-white"
                  }`}
                >
                  PASSIONATE COMPUTER SCIENCE ENGINEERING STUDENT
                </p>

              </div>
            </div>
          </section>

          <div
            className={`border-t py-5 overflow-hidden transition-colors duration-500 ${
              isLight ? "bg-zinc-50 border-zinc-200" : "bg-black border-white/10"
            }`}
          >
            <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
              {[...logos, ...logos, ...logos].map((logo, i) => (
                <span
                  key={i}
                  className={`text-xs tracking-[0.3em] uppercase font-medium transition-colors duration-500 ${
                    isLight ? "text-zinc-500" : "text-white/40"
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
    </Routes>

  );
}