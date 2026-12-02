import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

const PULL_THRESHOLD = 22;
const MAX_PULL = 72;

/**
 * Interactive pull-cord lamp placed beside the clock in the navbar.
 * Supports smooth pointer/touch dragging downward (as well as quick tap/keyboard)
 * to toggle between the initial dark (black) and light (white) themes.
 */
export default function ThemeLamp() {
  const { isLight, toggleTheme } = useTheme();
  const [isDragging, setIsDragging] = useState(false);
  const [pastThreshold, setPastThreshold] = useState(false);

  const pullY = useMotionValue(0);
  const cordHeight = useTransform(pullY, (y) => 16 + Math.max(0, y));
  const lampTilt = useTransform(pullY, [0, MAX_PULL], [0, -2]);
  const bulbScale = useTransform(pullY, [0, PULL_THRESHOLD, MAX_PULL], [1, 1.12, 1.18]);

  const dragState = useRef<{
    active: boolean;
    startY: number;
    maxDy: number;
    toggledInGesture: boolean;
  }>({
    active: false,
    startY: 0,
    maxDy: 0,
    toggledInGesture: false,
  });

  const triggerSpringBack = () => {
    animate(pullY, 0, {
      type: "spring",
      stiffness: 520,
      damping: 20,
      mass: 0.7,
    });
  };

  const triggerClickPull = () => {
    toggleTheme();
    animate(pullY, 24, {
      duration: 0.12,
      ease: "easeOut",
      onComplete: () => {
        triggerSpringBack();
      },
    });
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragState.current.active) return;

      const rawDy = Math.max(0, e.clientY - dragState.current.startY);
      const dampedDy =
        rawDy <= 42
          ? rawDy
          : 42 + (rawDy - 42) * 0.35;
      const clampedDy = Math.min(MAX_PULL, dampedDy);

      dragState.current.maxDy = Math.max(dragState.current.maxDy, rawDy);
      pullY.set(clampedDy);

      const crossed = clampedDy >= PULL_THRESHOLD;
      setPastThreshold(crossed);

      if (crossed && !dragState.current.toggledInGesture) {
        dragState.current.toggledInGesture = true;
        toggleTheme();
      }
    };

    const handlePointerUp = () => {
      if (!dragState.current.active) return;

      const wasTap =
        dragState.current.maxDy < 6 && !dragState.current.toggledInGesture;

      dragState.current.active = false;
      setIsDragging(false);
      setPastThreshold(false);

      if (wasTap) {
        triggerClickPull();
      } else {
        triggerSpringBack();
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [pullY, toggleTheme]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    dragState.current = {
      active: true,
      startY: e.clientY,
      maxDy: 0,
      toggledInGesture: false,
    };

    setIsDragging(true);
    setPastThreshold(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerClickPull();
    }
  };

  return (
    <div
      className="relative flex flex-col items-center select-none overflow-visible group"
      title={isLight ? "Pull cord for Dark Mode" : "Pull cord for Light Mode"}
    >
      {/* Interactive grab area covering lamp + hanging cord */}
      <div
        role="switch"
        aria-checked={isLight}
        aria-label={
          isLight
            ? "Light theme active. Pull or activate lamp cord to switch to dark mode."
            : "Dark theme active. Pull or activate lamp cord to switch to light mode."
        }
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        className={`relative flex items-center justify-center w-9 h-6 touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded-lg ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Warm downward light cone when lamp is ON (Light Mode) */}
        <div
          className={`pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-14 transition-opacity duration-500 ${
            isLight ? "opacity-80" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at top center, rgba(250, 204, 21, 0.32) 0%, rgba(253, 224, 71, 0.1) 50%, transparent 80%)",
          }}
        />

        {/* Lamp Fixture (Shade + Bulb) */}
        <motion.div
          style={{ rotate: lampTilt, scale: bulbScale }}
          className="relative z-10 flex flex-col items-center origin-top"
        >
          {/* Top mounting stem */}
          <div
            className={`w-[2px] h-1.5 rounded-full transition-colors duration-300 ${
              isLight ? "bg-zinc-500" : "bg-white/40"
            }`}
          />

          {/* Lamp shade SVG */}
          <svg
            width="34"
            height="21"
            viewBox="0 0 32 20"
            fill="none"
            className="overflow-visible"
          >
            {/* Outer warm halo in light mode */}
            {isLight && (
              <circle
                cx="16"
                cy="15"
                r="9"
                fill="rgba(250, 204, 21, 0.35)"
                className="blur-[4px]"
              />
            )}

            {/* Bulb */}
            <circle
              cx="16"
              cy="15.5"
              r="3.8"
              fill={isLight ? "#facc15" : pastThreshold ? "#fbbf24" : "#3f3f46"}
              stroke={isLight ? "#ca8a04" : "#71717a"}
              strokeWidth="0.9"
              className="transition-all duration-300"
            />

            {/* Shade dome */}
            <path
              d="M11 3.5C11 2.12 12.12 1 13.5 1H18.5C19.88 1 21 2.12 21 3.5L26.5 13.5C26.85 14.15 26.38 14.95 25.64 14.95H6.36C5.62 14.95 5.15 14.15 5.5 13.5L11 3.5Z"
              fill={isLight ? "#18181b" : "#27272a"}
              stroke={isLight ? "#eab308" : "rgba(255,255,255,0.45)"}
              strokeWidth="1.2"
              className="transition-colors duration-300"
            />

            {/* Shade specular highlight */}
            <path
              d="M12.5 3.5L9 12"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Hanging elastic pull cord + knob */}
        <motion.div
          animate={isDragging ? { y: 0 } : { y: [0, 4, 0] }}
          transition={
            isDragging
              ? { duration: 0.15 }
              : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[20px] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center px-3 pb-3"
        >
          <motion.div
            style={{ height: cordHeight }}
            className={`w-[1.5px] rounded-full transition-colors duration-200 ${
              pastThreshold
                ? "bg-amber-400"
                : isLight
                  ? "bg-zinc-700/80"
                  : "bg-white/60"
            }`}
          />

          {/* Pull bead / knob */}
          <div
            className={`w-2.5 h-2.5 rounded-full border transition-all duration-200 ${
              pastThreshold
                ? "scale-125 bg-amber-400 border-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.85)]"
                : isDragging
                  ? "scale-110 bg-amber-300 border-amber-500 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                  : isLight
                    ? "bg-zinc-900 border-amber-500 shadow-[0_2px_6px_rgba(0,0,0,0.25)] group-hover:scale-110"
                    : "bg-zinc-200 border-white/80 shadow-[0_0_8px_rgba(255,255,255,0.35)] group-hover:scale-110"
            }`}
          />
        </motion.div>
      </div>

      {/* Subtle desktop tooltip on hover when not dragging */}
      {!isDragging && (
        <span
          className={`pointer-events-none hidden md:block absolute top-11 right-0 whitespace-nowrap rounded-md px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200 border ${
            isLight
              ? "bg-zinc-900 text-white border-zinc-800 shadow-sm"
              : "bg-white/10 text-white/90 border-white/15 backdrop-blur-md"
          }`}
        >
          {isLight ? "Pull · Dark" : "Pull · Light"}
        </span>
      )}
    </div>
  );
}
