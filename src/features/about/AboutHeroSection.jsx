import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  School,
  Sparkles,
  Users,
} from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import schoolImage from "../../assets/images/vfs-hero-section/vfs1.jpg";

const HIGHLIGHTS = [
  { label: "Since 2009", icon: Award },
  { label: "English-medium learning", icon: BookOpen },
  { label: "Play Nursery to Class 12", icon: School },
];

const QUICK_STATS = [
  { value: "1200+", label: "Students guided", icon: Users },
  { value: "15+", label: "Years of learning", icon: Award },
  { value: "100%", label: "Focus on growth", icon: GraduationCap },
];

export default function AboutHeroSection() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#071A33] text-white">
      <img
        src={schoolImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071A33]/95 via-[#071A33]/80 to-[#071A33]/45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(0,207,200,0.2),transparent_30%),radial-gradient(circle_at_8%_90%,rgba(19,125,197,0.24),transparent_36%)]" />

      <div className="relative mx-auto grid min-h-[620px] max-w-[1240px] items-center gap-12 px-5 py-20 md:px-8 md:py-24 lg:min-h-[680px] lg:grid-cols-[1.12fr_0.88fr]">
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
          className="max-w-[720px]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100 backdrop-blur-md">
            <Sparkles size={14} />
            Get to know us
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.07] tracking-tight md:text-6xl">
            A place to learn.
            <span className="mt-1 block bg-gradient-to-r from-cyan-200 to-teal-200 bg-clip-text text-transparent">
              A community to grow.
            </span>
          </h1>

          <p className="mt-6 max-w-[650px] text-base leading-7 text-white/80 md:text-lg md:leading-8">
            At Vrinda Foundation School, every child is encouraged to build
            confidence, curiosity, and a strong foundation for the future.
          </p>
          <p className="mt-3 max-w-[640px] text-sm leading-7 text-white/70 md:text-base">
            From Play Nursery to Class 12, we combine thoughtful teaching,
            English communication, and a caring school community.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-sm sm:text-sm"
                >
                  <Icon size={14} className="text-cyan-200" />
                  {item.label}
                </span>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate("/admissions")}
              className="group inline-flex items-center gap-2 rounded-full bg-[#00CFC8] px-6 py-3.5 text-sm font-bold text-[#0A2342] shadow-[0_12px_30px_rgba(0,207,200,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100"
            >
              Explore admissions
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#school-story"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3.5 text-sm font-semibold text-white/90 transition duration-200 hover:border-white/70 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100"
            >
              Our approach
              <ArrowDown size={16} />
            </a>
          </div>
        </Motion.div>

        <Motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.12,
            ease: "easeOut",
          }}
          className="relative mx-auto w-full max-w-[460px] rounded-[30px] border border-white/20 bg-[#081A33]/65 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.26)] backdrop-blur-xl md:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/12 text-cyan-100">
              <School size={23} />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100/80">
                Growing together
              </p>
              <h2 className="mt-1 text-xl font-semibold leading-snug text-white md:text-2xl">
                Learning with purpose, every day.
              </h2>
            </div>
          </div>

          <div className="mt-7 divide-y divide-white/10">
            {QUICK_STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Motion.div
                  key={stat.label}
                  initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    delay: reduceMotion ? 0 : 0.3 + index * 0.1,
                  }}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-cyan-100">
                    <Icon size={19} />
                  </span>
                  <span className="flex flex-1 items-baseline justify-between gap-3">
                    <span className="text-sm text-white/75">{stat.label}</span>
                    <span className="text-xl font-semibold tracking-tight text-white">
                      {stat.value}
                    </span>
                  </span>
                </Motion.div>
              );
            })}
          </div>
        </Motion.aside>
      </div>
    </section>
  );
}
