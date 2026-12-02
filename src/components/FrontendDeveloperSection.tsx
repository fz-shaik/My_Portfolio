import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import ResumeModal from "./ResumeModal";
import { useTheme } from "@/context/ThemeContext";

const BandCard = lazy(() => import("./BandCard"));

export default function FrontendDeveloperSection() {
  const { isLight } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  const [showSetup, setShowSetup] = useState(true);
  const [showResume, setShowResume] = useState(false);
  const [goAbout, setGoAbout] = useState(false);

  const navigate = useNavigate();

  // page exit → navigate after animation
  useEffect(() => {
    if (goAbout) {
      const t = setTimeout(() => {
        navigate("/about");
      }, 1800);

      return () => clearTimeout(t);
    }
  }, [goAbout, navigate]);

  return (

    <motion.section
      ref={ref}
      id="frontend"
      initial={{
        x: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
      }}
      animate={
        goAbout
          ? {
            x: "-40vw",
            scale: 0.92,
            opacity: 0,
            filter: "blur(8px)",
          }
          : {
            x: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
          }
      }
      transition={{
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative w-full min-h-screen overflow-hidden flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 pt-16 md:pt-28 pb-12 select-none transition-colors duration-500 ${
        isLight ? "bg-white text-zinc-900" : "bg-black text-white"
      }`}
    >
      {/* TEXT */}
      <div className="relative z-10 max-w-2xl">
        <motion.div className="flex items-center mb-6">
          <motion.span
            animate={{
              width: ["0ch", "32ch", "32ch", "0ch"],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.3, 0.8, 1],
            }}
            className={`inline-block overflow-hidden whitespace-nowrap text-[11px] tracking-[0.3em] uppercase font-mono transition-colors duration-500 ${
              isLight ? "text-zinc-500" : "text-white/60"
            }`}
          >
            ✦ Ready To Challenge A Work
          </motion.span>

          <motion.span
            animate={{
              opacity: [1, 0, 1],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
            }}
            className={`font-mono ml-[2px] ${
              isLight ? "text-zinc-500" : "text-white/60"
            }`}
          >
            |
          </motion.span>
        </motion.div>

        <div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 50 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className={`font-extrabold leading-[1.05] tracking-tight text-[clamp(56px,9vw,120px)] transition-colors duration-500 ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            Fullstack
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, x: -80, rotate: -4 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: -80, rotate: -4 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`font-extrabold leading-[1.05] tracking-tight text-[clamp(56px,9vw,120px)] mb-6 transition-colors duration-500 ${
              isLight ? "text-zinc-500" : "text-white/70"
            }`}
          >
            Developer
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.6 }}
          className={`relative text-sm sm:text-base lg:text-xl
    leading-relaxed max-w-md
    font-[Poppins] font-medium
    tracking-wide
    text-transparent bg-clip-text
    bg-[length:200%_auto]
    bg-gradient-to-r
    animate-[shine_4s_linear_infinite] ${
      isLight
        ? "from-zinc-900 via-zinc-500 to-zinc-900"
        : "from-white via-white/60 to-white"
    }`}
        >
          Skilled in Java, Spring Boot, React.js, MySQL, and REST APIs, with hands-on experience in full-stack development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 flex flex-wrap gap-4"
        >
          {["Java", "Spring Boot", "React.js", "MySQL", "REST APIs"].map((tech) => (
            <div
              key={tech}
              className={`relative group px-5 py-2.5 rounded-2xl text-sm font-medium backdrop-blur-xl border overflow-hidden transition-all duration-300 ${
                isLight
                  ? "text-zinc-800 bg-zinc-100 border-zinc-300/80 shadow-sm"
                  : "text-white/90 bg-white/5 border-white/10"
              }`}
            >
              {/* animated border fill */}
              <span
                className={`absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-gradient-to-r to-transparent ${
                  isLight
                    ? "from-zinc-900/10 via-zinc-900/5"
                    : "from-white/20 via-white/10"
                }`}
              ></span>

              {/* glowing border line */}
              <span
                className={`absolute inset-0 rounded-2xl border opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isLight ? "border-zinc-400" : "border-white/30"
                }`}
              ></span>

              {/* text */}
              <span className="relative z-10">{tech}</span>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-col [@media(min-width:540px)]:flex-row items-start md:items-center gap-4">
          {/* Show Card Button */}
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            onClick={() => setShowSetup((s) => !s)}
            className={`inline-flex items-center gap-2 border px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold transition-all duration-200 rounded-full relative z-20 cursor-pointer ${
              isLight
                ? "border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white"
                : "border-sky-400/80 text-sky-300 hover:bg-sky-400 hover:text-black"
            }`}
          >
            {showSetup ? "Hide Card" : "Show Card"}
          </motion.button>

          {/* About Button */}
          <motion.button
            initial={{ opacity: 0, x: 80 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, delay: 1.4 }}
            onClick={() => setGoAbout(true)}
            className={`inline-flex items-center gap-2 border px-6 py-3 text-xs uppercase font-bold rounded-full transition cursor-pointer ${
              isLight
                ? "border-zinc-400 text-zinc-900 hover:bg-zinc-900 hover:text-white"
                : "border-white/30 text-white hover:bg-white hover:text-black"
            }`}
          >
            About Me
          </motion.button>

          {/* Resume Button */}
          <motion.button
            initial={{ opacity: 0, x: 80 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, delay: 1.5 }}
            onClick={() => setShowResume(true)}
            className={`inline-flex items-center gap-2 border px-6 py-3 text-xs uppercase font-bold rounded-full transition cursor-pointer ${
              isLight
                ? "border-zinc-400 text-zinc-900 hover:bg-zinc-900 hover:text-white"
                : "border-white/30 text-white hover:bg-white hover:text-black"
            }`}
          >
            <FileText className="w-4 h-4" />
            Resume
          </motion.button>
        </div>
      </div>

      {/* 3D ID CARD HOLDER SECTION */}
      <AnimatePresence>
        {showSetup && (
          <motion.div
            initial={{ opacity: 0, y: -60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[48%] h-[480px] md:h-[580px] mt-10 lg:mt-0 flex items-center justify-center relative z-10 pointer-events-auto"
          >
            <div
              className={`absolute top-4 right-4 z-30 pointer-events-none flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md text-[10px] sm:text-[11px] font-mono tracking-widest uppercase animate-pulse ${
                isLight
                  ? "bg-zinc-900/90 border-zinc-700 text-sky-300 shadow-[0_6px_20px_rgba(0,0,0,0.18)]"
                  : "bg-white/10 border-white/20 text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.3)]"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              <span>✦ Drag ID Card</span>
            </div>
            <Suspense fallback={null}>
              <BandCard />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESUME MODAL */}
      <AnimatePresence>
        {showResume && (
          <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />
        )}
      </AnimatePresence>
    </motion.section>
  );
}