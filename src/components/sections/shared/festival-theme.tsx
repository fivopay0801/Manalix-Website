import React, { useEffect, useRef, useState } from "react";
import { X, Sparkles, Snowflake, PartyPopper } from "lucide-react";

export type FestivalId = "christmas" | "new-year";

export interface FestivalConfig {
  id: FestivalId;
  name: string;
  /** Month is 1-indexed (1 = Jan, 12 = Dec) */
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  badge: string;
  getTitle: (now: Date) => string;
  subtitle: string;
  particleType: "snow" | "confetti";
  accentGradient: string;
  borderClass: string;
  glowClass: string;
  badgeClass: string;
}

/**
 * Automatic date-based festival schedules.
 * - Christmas: Dec 20 – Dec 26 (automatically ends after Dec 26)
 * - New Year: Dec 27 – Jan 5 (automatically activates after Christmas ends)
 * Add future festivals here anytime.
 */
const FESTIVAL_SCHEDULES: FestivalConfig[] = [
  {
    id: "christmas",
    name: "Christmas",
    startMonth: 12,
    startDay: 20,
    endMonth: 12,
    endDay: 26,
    badge: "Season's Greetings",
    getTitle: () => "Merry Christmas!",
    subtitle:
      "Wishing your credit society & team joy, warmth, and prosperous growth.",
    particleType: "snow",
    accentGradient: "from-rose-500 via-emerald-400 to-amber-300",
    borderClass: "border-emerald-400/30 hover:border-rose-400/50",
    glowClass: "from-rose-500/20 via-emerald-500/15 to-amber-500/10",
    badgeClass: "bg-rose-500/15 text-rose-300 border-rose-400/30",
  },
  {
    id: "new-year",
    name: "New Year",
    startMonth: 12,
    startDay: 27,
    endMonth: 1,
    endDay: 5,
    badge: "New Beginnings",
    getTitle: (now: Date) => {
      const month = now.getMonth() + 1;
      const year = month === 12 ? now.getFullYear() + 1 : now.getFullYear();
      return `Happy New Year ${year}!`;
    },
    subtitle:
      "Here's to smarter cooperative banking, seamless growth & success ahead.",
    particleType: "confetti",
    accentGradient: "from-amber-300 via-cyan-400 to-blue-500",
    borderClass: "border-amber-400/35 hover:border-cyan-400/55",
    glowClass: "from-amber-500/20 via-cyan-500/15 to-blue-500/15",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  },
];

function isDateInRange(
  month: number,
  day: number,
  startMonth: number,
  startDay: number,
  endMonth: number,
  endDay: number
): boolean {
  const current = month * 100 + day;
  const start = startMonth * 100 + startDay;
  const end = endMonth * 100 + endDay;

  if (start <= end) {
    return current >= start && current <= end;
  }
  // Wraps across year boundary (e.g., Dec 27 -> Jan 5)
  return current >= start || current <= end;
}

export function getActiveFestival(now: Date = new Date()): FestivalConfig | null {
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("festival");
    if (preview === "none") return null;
    if (preview) {
      const matched = FESTIVAL_SCHEDULES.find((f) => f.id === preview);
      if (matched) return matched;
    }
  }

  const month = now.getMonth() + 1;
  const day = now.getDate();

  return (
    FESTIVAL_SCHEDULES.find((festival) =>
      isDateInRange(
        month,
        day,
        festival.startMonth,
        festival.startDay,
        festival.endMonth,
        festival.endDay
      )
    ) ?? null
  );
}

export function useActiveFestival(): { festival: FestivalConfig | null; now: Date } {
  const [festival, setFestival] = useState<FestivalConfig | null>(null);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const updateFestival = () => {
      const current = new Date();
      setNow(current);
      setFestival(getActiveFestival(current));
    };

    updateFestival();
    const interval = setInterval(updateFestival, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { festival, now };
}

export const SantaCapSvg: React.FC<{ className?: string }> = ({
  className = "w-8 h-8",
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Red Hat Body */}
    <path
      d="M12 40C14 22 28 11 45 14C51 15 55 20 53 26C48 22 40 23 37 29C35 33 37 38 40 40H12Z"
      fill="#DC2626"
    />
    {/* Subtle Hat Shadow */}
    <path
      d="M15 39C18 25 29 16 42 17C34 20 27 28 26 39H15Z"
      fill="#B91C1C"
      opacity="0.45"
    />
    {/* Fluffy White Brim */}
    <rect
      x="8"
      y="37"
      width="37"
      height="11"
      rx="5.5"
      fill="#FFFFFF"
      stroke="#E2E8F0"
      strokeWidth="1.5"
    />
    {/* White Pom-Pom */}
    <circle
      cx="53"
      cy="24"
      r="6.5"
      fill="#FFFFFF"
      stroke="#E2E8F0"
      strokeWidth="1.5"
    />
  </svg>
);

export const HollyLeavesSvg: React.FC<{ className?: string }> = ({
  className = "w-7 h-7",
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 22C18 14 10 13 6 18C10 21 10 26 7 30C13 30 19 28 24 22Z"
      fill="#15803D"
    />
    <path
      d="M24 22C30 14 38 13 42 18C38 21 38 26 41 30C35 30 29 28 24 22Z"
      fill="#16A34A"
    />
    <circle cx="24" cy="23" r="3.2" fill="#DC2626" />
    <circle cx="20.5" cy="26.5" r="2.8" fill="#EF4444" />
    <circle cx="27.5" cy="26.5" r="2.8" fill="#B91C1C" />
  </svg>
);

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  wobble: number;
  wobbleSpeed: number;
}

const FestivalCanvas: React.FC<{ type: "snow" | "confetti" }> = ({ type }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const count = width < 768 ? 24 : 42;
    const confettiColors = [
      "rgba(251, 191, 36, 0.75)", // amber/gold
      "rgba(34, 211, 238, 0.75)", // cyan
      "rgba(96, 165, 250, 0.75)", // blue
      "rgba(244, 114, 182, 0.7)", // pink
      "rgba(255, 255, 255, 0.8)", // white
    ];

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: type === "snow" ? Math.random() * 2.6 + 1.4 : Math.random() * 3 + 1.8,
      speedY: type === "snow" ? Math.random() * 0.8 + 0.35 : Math.random() * 0.9 + 0.4,
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.45 + 0.25,
      color:
        type === "snow"
          ? "rgba(255, 255, 255, 0.85)"
          : confettiColors[Math.floor(Math.random() * confettiColors.length)],
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.wobble += p.wobbleSpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.35;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (type === "snow") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.wobble);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size * 1.4, p.size * 0.85);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [type]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30"
    />
  );
};

export const FestivalTheme: React.FC = () => {
  const [festival, setFestival] = useState<FestivalConfig | null>(null);
  const [now, setNow] = useState<Date>(() => new Date());
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const updateFestival = () => {
      const current = new Date();
      setNow(current);
      const active = getActiveFestival(current);
      setFestival(active);

      if (active) {
        try {
          const isDismissed =
            sessionStorage.getItem(`manalix_festival_dismissed_${active.id}`) ===
            "true";
          setDismissed(isDismissed);
        } catch {
          setDismissed(false);
        }
      }
    };

    updateFestival();
    // Re-check every minute so midnight transitions (e.g., Dec 26 -> Dec 27) switch automatically
    const interval = setInterval(updateFestival, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (!festival) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(`manalix_festival_dismissed_${festival.id}`, "true");
    } catch {
      // Ignore storage errors
    }
  };

  const title = festival.getTitle(now);

  return (
    <>
      {/* Subtle Ambient Top Festive Glow */}
      <div
        aria-hidden="true"
        className={`fixed top-0 inset-x-0 h-1 bg-gradient-to-r ${festival.accentGradient} z-50 opacity-85 pointer-events-none`}
      />

      {/* Lightweight Ambient Particles (Snow for Christmas, Sparkles for New Year) */}
      <FestivalCanvas type={festival.particleType} />

      {/* Dismissible Floating Festive Greeting Card */}
      {!dismissed && (
        <aside
          aria-label={`${festival.name} greeting`}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[330px] w-[calc(100vw-2rem)] animate-in fade-in slide-in-from-bottom-4 duration-500"
        >
          <div
            className={`relative overflow-hidden rounded-2xl border ${festival.borderClass} bg-[#0B0F19]/90 backdrop-blur-xl p-4 shadow-[0_12px_40px_rgba(0,0,0,0.55)] transition-all duration-300`}
          >
            {/* Ambient Card Glow */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-br ${festival.glowClass} pointer-events-none`}
            />

            <div className="relative z-10 flex items-start gap-3">
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                {festival.id === "christmas" ? (
                  <Snowflake className="w-5 h-5 text-emerald-300 animate-spin" style={{ animationDuration: "10s" }} />
                ) : (
                  <PartyPopper className="w-5 h-5 text-amber-300" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pr-5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${festival.badgeClass} mb-1.5`}
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  {festival.badge}
                </span>
                <h4
                  className={`text-base font-bold bg-gradient-to-r ${festival.accentGradient} bg-clip-text text-transparent leading-tight`}
                >
                  {title}
                </h4>
                <p className="text-xs text-white/75 leading-relaxed mt-1">
                  {festival.subtitle}
                </p>
              </div>

              {/* Dismiss Button */}
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Close festive greeting"
                className="absolute top-0 right-0 p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};

export default FestivalTheme;
