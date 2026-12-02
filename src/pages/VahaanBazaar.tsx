import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Car,
  Search,
  Database,
  Server,
  Cloud,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";

const base = import.meta.env.BASE_URL;

const features = [
  {
    icon: Car,
    title: "Vehicle Listing & Management",
    description:
      "Users can easily list vehicles for sale with detailed specifications, pricing, and images, as well as update or manage their listings.",
  },
  {
    icon: Search,
    title: "Smart Browsing & Discovery",
    description:
      "Centralized digital marketplace allowing buyers to browse, search, and compare vehicles seamlessly without visiting physical showrooms.",
  },
  {
    icon: Server,
    title: "RESTful API Architecture",
    description:
      "Robust Spring Boot backend exposing clean RESTful endpoints for vehicle CRUD operations, search queries, and data validation.",
  },
  {
    icon: Database,
    title: "MongoDB Data Persistence",
    description:
      "Flexible NoSQL schema with MongoDB for storing vehicle listings, user interactions, and application metadata.",
  },
  {
    icon: ShieldCheck,
    title: "Showroom-Free Convenience",
    description:
      "Streamlines the end-to-end buying and selling workflow into a single accessible web platform.",
  },
  {
    icon: Cloud,
    title: "Cloud Deployment on Vercel",
    description:
      "Deployed on Vercel for fast, reliable global hosting with continuous delivery.",
  },
];

const technologies = [
  {
    name: "React.js",
    role: "Frontend UI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "Spring Boot",
    role: "Backend Framework",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  },
  {
    name: "MongoDB",
    role: "NoSQL Database",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "REST APIs",
    role: "API Architecture",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "Vercel",
    role: "Cloud Hosting",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
  },
];

export default function VahaanBazaar() {
  const { isLight } = useTheme();

  return (
    <main
      className={`min-h-screen transition-colors duration-500 ${
        isLight ? "bg-white text-zinc-900" : "bg-black text-white"
      }`}
    >
      {/* Hero Banner */}
      <section
        className={`relative overflow-hidden border-b px-6 sm:px-10 md:px-16 py-16 md:py-24 transition-colors duration-500 ${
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
              Full-Stack Web Application · Nov 2025 – Dec 2025
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
              Vahaan{" "}
              <span className={isLight ? "text-sky-600" : "text-[#36bcf7]"}>
                Bazaar
              </span>
            </h1>
            <p
              className={`text-base sm:text-lg max-w-2xl leading-relaxed mb-8 ${
                isLight ? "text-zinc-600" : "text-zinc-300"
              }`}
            >
              A full-stack online vehicle marketplace enabling users to buy and
              sell vehicles through a centralized digital platform — providing a
              convenient alternative to traditional showroom-based transactions.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://vaahanbazaar.vercel.app/"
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
              <a
                href="https://github.com/fz-shaik/Vahaan_Bazaar"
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
            src={`${base}assets/vahaan_bazaar.jpg`}
            alt="Vahaan Bazaar - Full-Stack Vehicle Marketplace"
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
          <p>
            <strong>Vahaan Bazaar</strong> is a full-stack online vehicle
            marketplace built to digitize and simplify buying and selling
            vehicles without the friction of traditional showroom visits.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Frontend:</strong> Responsive React.js interface for
              browsing, filtering, and managing vehicle listings.
            </li>
            <li>
              <strong>Backend:</strong> Spring Boot RESTful APIs handling
              vehicle CRUD operations, validation, and business logic.
            </li>
            <li>
              <strong>Database:</strong> MongoDB for flexible NoSQL storage of
              vehicle details and application data.
            </li>
            <li>
              <strong>Deployment:</strong> Hosted on Vercel for fast, reliable
              global access.
            </li>
          </ul>
        </div>
      </section>

      {/* Functionalities */}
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
            {features.map((feat, idx) => {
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

      {/* Developed By Technologies */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">
          Technologies Used
        </h2>
        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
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
