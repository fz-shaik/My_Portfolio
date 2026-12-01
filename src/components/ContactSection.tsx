import { useState } from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
import { FaInstagram, FaGithub, FaYoutube, FaTelegram } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";


export default function ContactSection() {
    const { isLight } = useTheme();
    const [form, setForm] = useState({
        name: "",
        message: "",
    });

    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSend = () => {
        if (!form.name || !form.message) return;

        const text = `Hello, my name is ${form.name}%0A%0A${form.message}`;

        const phone = "919182622928";

        window.open(
            `https://wa.me/${phone}?text=${text}`,
            "_blank"
        );
    };



    return (
        <section
            className={`relative w-full min-h-screen overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 py-24 transition-colors duration-500 ${
                isLight ? "bg-white text-zinc-900" : "bg-black text-white"
            }`}
        >
            {/* premium grid background */}
            <div
                className={`absolute inset-0 pointer-events-none ${
                    isLight ? "opacity-[0.06]" : "opacity-[0.04]"
                }`}
                style={{
                    backgroundImage: isLight
                        ? `
                    linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)
                    `
                        : `
                    linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: "40px 40px",
                }}
            />

            {/* background glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className={`absolute top-[-180px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[140px] opacity-20 ${
                        isLight ? "bg-zinc-400/20" : "bg-white/10"
                    }`}
                />

                <div
                    className={`absolute bottom-[-220px] right-[-120px] w-[350px] h-[350px] rounded-full blur-[120px] ${
                        isLight ? "bg-zinc-400/15" : "bg-white/5"
                    }`}
                />

                <div
                    className={`absolute top-[30%] left-[-120px] w-[300px] h-[300px] rounded-full blur-[120px] ${
                        isLight ? "bg-zinc-400/15" : "bg-white/5"
                    }`}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">

                {/* heading */}
                <div className="text-center space-y-5 mb-16">

                    <div
                        className={`absolute left-1/2 top-0 -translate-x-1/2 w-72 h-72 blur-[120px] rounded-full opacity-40 animate-pulse ${
                            isLight ? "bg-zinc-300/30" : "bg-white/10"
                        }`}
                    />

                    {/* label */}
                    <div className="relative flex items-center justify-center gap-4 opacity-0 animate-[fadeSlideDown_0.8s_ease_forwards]">

                        <div className="relative overflow-hidden">
                            <div className={`w-10 h-px ${isLight ? "bg-zinc-300" : "bg-white/20"}`} />

                            <div
                                className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${
                                    isLight ? "via-zinc-700" : "via-white/80"
                                }`}
                            />
                        </div>

                        <span
                            className={`text-[10px] uppercase tracking-[0.45em] font-mono ${
                                isLight ? "text-zinc-500" : "text-white/35"
                            }`}
                        >
                            Contact
                        </span>

                        <div className="relative overflow-hidden">
                            <div className={`w-10 h-px ${isLight ? "bg-zinc-300" : "bg-white/20"}`} />

                            <div
                                className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${
                                    isLight ? "via-zinc-700" : "via-white/80"
                                }`}
                            />
                        </div>
                    </div>

                    {/* title */}
                    <div className="relative overflow-hidden">
                        <h1
                            className={`font-black tracking-tight leading-none opacity-0 animate-[headingReveal_1s_cubic-bezier(0.22,1,0.36,1)_0.15s_forwards] ${
                                isLight
                                    ? "text-zinc-900 drop-shadow-[0_0_20px_rgba(0,0,0,0.08)]"
                                    : "text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                            }`}
                            style={{
                                fontSize: "clamp(42px,7vw,92px)",
                            }}
                        >
                            <span
                                className={`inline-block bg-gradient-to-b bg-clip-text text-transparent ${
                                    isLight
                                        ? "from-zinc-950 via-zinc-800 to-zinc-500"
                                        : "from-white via-white to-white/45"
                                }`}
                            >
                                Let's Connect
                            </span>
                        </h1>
                    </div>
                </div>

                {/* layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* left side */}
                    <div
                        className="flex flex-col items-center lg:items-start
        text-center lg:text-left
        justify-center gap-8 opacity-0
        animate-[fadeSlideUp_0.8s_ease_0.35s_forwards]"
                    >

                        {/* heading / text */}
                        <div className="space-y-4">

                            <p
                                className={`relative text-sm sm:text-base lg:text-xl
    leading-relaxed max-w-md
    font-[Poppins] font-medium
    tracking-wide
    text-transparent bg-clip-text
    bg-[length:200%_auto]
    bg-gradient-to-r
    animate-[shine_4s_linear_infinite] ${
      isLight
        ? "from-zinc-950 via-zinc-500 to-zinc-950"
        : "from-white via-white/60 to-white"
    }`}
                            >
                                Have an idea, project, or collaboration in mind?
                                Send me a message and let’s create something
                                clean, modern, and impactful together.
                            </p>

                        </div>

                        {/* social icons */}
                        <div className="flex items-center justify-center lg:justify-start gap-5 mt-2">

                            {/* gmail */}
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mfshaik03@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative flex flex-col items-center gap-2"
                            >
                                <div
                                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-red-400/40 group-hover:bg-red-500/10 group-hover:shadow-[0_0_25px_rgba(234,67,53,0.2)] ${
                                        isLight
                                            ? "border-zinc-200 bg-zinc-100"
                                            : "border-white/10 bg-white/[0.04]"
                                    }`}
                                >
                                    <FaEnvelope
                                        className={`group-hover:text-red-500 text-[18px] sm:text-[20px] transition-all duration-300 ${
                                            isLight ? "text-zinc-700" : "text-white/80"
                                        }`}
                                    />
                                    <div
                                        className="absolute inset-0 rounded-2xl opacity-0
                                            group-hover:opacity-100 transition-opacity duration-300"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, rgba(234,67,53,0.08), transparent)",
                                        }}
                                    />
                                </div>
                                <span
                                    className={`text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-red-500 transition-colors duration-300 ${
                                        isLight ? "text-zinc-500" : "text-white/40"
                                    }`}
                                >
                                    Gmail
                                </span>
                            </a>

                            {/* whatsapp */}
                            <a
                                href="https://wa.me/919182622928"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative flex flex-col items-center gap-2"
                            >
                                <div
                                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-green-500/40 group-hover:bg-green-500/10 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.25)] ${
                                        isLight
                                            ? "border-zinc-200 bg-zinc-100"
                                            : "border-white/10 bg-white/[0.04]"
                                    }`}
                                >
                                    <FaWhatsapp
                                        className={`group-hover:text-green-500 text-[20px] sm:text-[24px] transition-all duration-300 ${
                                            isLight ? "text-zinc-700" : "text-white/80"
                                        }`}
                                    />
                                    <div
                                        className="absolute inset-0 rounded-2xl opacity-0
                                            group-hover:opacity-100 transition-opacity duration-300"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, rgba(34,197,94,0.08), transparent)",
                                        }}
                                    />
                                    <div className="absolute inset-0 rounded-2xl border border-green-400/30 animate-ping" />
                                </div>
                                <span
                                    className={`text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-green-500 transition-colors duration-300 ${
                                        isLight ? "text-zinc-500" : "text-white/40"
                                    }`}
                                >
                                    WhatsApp
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* contact card */}
                    <div
                        className="relative rounded-[32px]
                        overflow-hidden opacity-0
                        animate-[cardReveal_1s_ease_0.4s_forwards,floatCard_6s_ease-in-out_infinite]"
                    >

                        <motion.div
                            onMouseMove={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();

                                setPosition({
                                    x: e.clientX - rect.left,
                                    y: e.clientY - rect.top,
                                });
                            }}
                            whileHover={{
                                rotateX: 4,
                                rotateY: -4,
                                scale: 1.01,
                            }}
                            transition={{
                                duration: 0.4,
                            }}
                            className={`relative border rounded-[32px] backdrop-blur-xl overflow-hidden group transition-colors duration-500 ${
                                isLight
                                    ? "bg-white border-zinc-200 shadow-[0_20px_70px_rgba(0,0,0,0.08)]"
                                    : "bg-black border-white/15 shadow-[0_20px_80px_rgba(255,255,255,0.06)]"
                            }`}
                        >

                            {/* animated border */}
                            <div className="absolute inset-0 rounded-[32px] overflow-hidden">
                                <div
                                    className="absolute inset-[-200%]
                                    animate-[spinGlow_10s_linear_infinite]"
                                    style={{
                                        background: isLight
                                            ? "conic-gradient(from 0deg, transparent, rgba(0,0,0,0.12), transparent 30%)"
                                            : "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.18), transparent 30%)",
                                    }}
                                />
                            </div>

                            {/* glow */}
                            <div
                                className="absolute w-72 h-72 rounded-full pointer-events-none
                                blur-[90px] opacity-20 transition-all duration-200"
                                style={{
                                    left: position.x - 140,
                                    top: position.y - 140,
                                    background: isLight
                                        ? "radial-gradient(circle, rgba(0,0,0,0.12), transparent 70%)"
                                        : "radial-gradient(circle, rgba(255,255,255,0.18), transparent 70%)",
                                }}
                            />

                            {/* top gradient */}
                            <div
                                className="absolute inset-0 opacity-30"
                                style={{
                                    background: isLight
                                        ? "radial-gradient(circle at 50% 0%, rgba(0,0,0,0.04), transparent 70%)"
                                        : "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1), transparent 70%)",
                                }}
                            />

                            {/* top line */}
                            <div
                                className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-60 ${
                                    isLight ? "via-zinc-300" : "via-white/40"
                                }`}
                            />

                            {/* extra glow */}
                            <div
                                className={`absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 blur-[100px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-700 ${
                                    isLight ? "bg-zinc-200/50" : "bg-white/5"
                                }`}
                            />

                            <div className="relative z-10 p-6 sm:p-7 space-y-6">

                                {/* top */}
                                <div className="space-y-3">
                                    <div className="flex items-baseline gap-3">
                                        <h2
                                            className={`text-2xl font-black tracking-tight bg-gradient-to-r bg-clip-text text-transparent ${
                                                isLight
                                                    ? "from-zinc-950 via-zinc-800 to-zinc-600"
                                                    : "from-white via-white to-white/70"
                                            }`}
                                        >
                                            Send Message
                                        </h2>

                                        <span
                                            className={`text-xs uppercase tracking-widest font-mono ${
                                                isLight ? "text-zinc-400" : "text-white/25"
                                            }`}
                                        >
                                            Direct
                                        </span>
                                    </div>

                                    <p
                                        className={`text-sm leading-relaxed ${
                                            isLight ? "text-zinc-500" : "text-white/35"
                                        }`}
                                    >
                                        Your message opens directly in WhatsApp.
                                    </p>
                                </div>

                                {/* form */}
                                <div className="space-y-4">

                                    {/* input */}
                                    <div className="relative group/input">
                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Your Name"
                                            className={`w-full h-14 px-6 rounded-[16px] backdrop-blur-2xl border outline-none transition-all duration-300 font-medium ${
                                                isLight
                                                    ? "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400 group-hover/input:border-zinc-300 focus:border-zinc-400"
                                                    : "bg-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] border-white/10 group-hover/input:border-white/20 text-white placeholder:text-white/20 focus:border-white/30 focus:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                                            }`}
                                        />
                                    </div>

                                    {/* textarea */}
                                    <div className="relative group/textarea">
                                        <textarea
                                            rows={4}
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            placeholder="Write your message..."
                                            className={`w-full p-5 rounded-[16px] resize-none backdrop-blur-2xl border outline-none transition-all duration-300 font-medium leading-relaxed ${
                                                isLight
                                                    ? "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400 group-hover/textarea:border-zinc-300 focus:border-zinc-400"
                                                    : "bg-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] border-white/10 group-hover/textarea:border-white/20 text-white placeholder:text-white/20 focus:border-white/30 focus:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                                            }`}
                                        />
                                    </div>

                                    {/* button */}
                                    <button
                                        onClick={handleSend}
                                        disabled={!form.name || !form.message}
                                        className={`group/btn relative overflow-hidden w-full h-12 rounded-[16px] mt-6 bg-gradient-to-b font-bold tracking-wide text-sm uppercase transition-all duration-400 hover:scale-[1.02] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                                            isLight
                                                ? "from-zinc-900 to-zinc-700 text-white hover:shadow-[0_12px_40px_rgba(0,0,0,0.2)]"
                                                : "from-white to-zinc-300 text-black hover:shadow-[0_12px_40px_rgba(255,255,255,0.15)]"
                                        }`}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            <svg
                                                className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.8429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.16126562 C3.34915502,0.9 2.40734225,1.00636533 1.77946707,1.4776575 C0.994623095,2.10604706 0.837654326,3.0486314 1.15159189,3.99621575 L3.03521743,10.4371852 C3.03521743,10.5942826 3.19218622,10.75138 3.50612381,10.75138 L16.6915026,11.5368670 C16.6915026,11.5368670 17.1624089,11.5368670 17.1624089,12.0081591 C17.1624089,12.4794512 16.6915026,12.4744748 16.6915026,12.4744748 Z" />
                                            </svg>

                                            Send Message
                                        </span>

                                        {/* button shine */}
                                        <div
                                            className="absolute inset-0 opacity-0
                                            group-hover/btn:opacity-100 transition-opacity duration-500"
                                            style={{
                                                background:
                                                    "linear-gradient(120deg, transparent, rgba(255,255,255,0.5), transparent)",
                                                animation:
                                                    "premiumShine 2s linear infinite",
                                            }}
                                        />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeSlideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeSlideUp {
                    from {
                        opacity: 0;
                        transform: translateY(24px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes shine {
    0% {
        background-position: 200% center;
    }
    100% {
        background-position: -200% center;
    }
}

                @keyframes headingReveal {
                    from {
                        opacity: 0;
                        transform: translateY(80px) scale(0.92);
                        filter: blur(12px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                        filter: blur(0px);
                    }
                }

                @keyframes lineMove {
                    from {
                        transform: translateX(-120%);
                    }

                    to {
                        transform: translateX(120%);
                    }
                }

                @keyframes cardReveal {
                    from {
                        opacity: 0;
                        transform: translateY(50px) scale(0.96);
                        filter: blur(10px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                        filter: blur(0px);
                    }
                }

                @keyframes premiumShine {
                    from {
                        transform: translateX(-200%);
                    }

                    to {
                        transform: translateX(200%);
                    }
                }

                @keyframes spinGlow {
                    from {
                        transform: rotate(0deg);
                    }

                    to {
                        transform: rotate(360deg);
                    }
                }

                @keyframes floatCard {
                    0% {
                        transform: translateY(0px);
                    }

                    50% {
                        transform: translateY(-10px);
                    }

                    100% {
                        transform: translateY(0px);
                    }
                }
            `}</style>
            
            {/* footer */}
            <div
                className={`relative z-10 mt-24 border-t pt-12 pb-8 ${
                    isLight ? "border-zinc-200" : "border-white/10"
                }`}
            >

                <div className="relative flex flex-col items-center gap-7">
                    

<p className={`text-center text-sm tracking-[0.22em] ${isLight ? "text-zinc-500" : "text-white/35"}`}>
  Created by{" "}
  
  <span className={`relative inline-block ${isLight ? "text-zinc-900" : "text-white/70"}`}>
    fayaz
    <span className="absolute left-1/2 -translate-x-1/2 -bottom-2">
      <div
        className={`h-px w-24 bg-gradient-to-r from-transparent to-transparent ${
          isLight ? "via-zinc-400" : "via-white/25"
        }`}
      />
    </span>
  </span>
</p>
                </div>
            </div>
        </section>
    );
}
