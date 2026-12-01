import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Medal,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import coachPortrait from "../assets/images/coach.jpeg";

const HERO_BADGES = [
  { label: "6+ years of training", icon: Award },
  { label: "Discipline first", icon: ShieldCheck },
  { label: "Tournament ready", icon: Trophy },
];

const HERO_STATS = [
  { value: "27+", label: "Years of coach experience", icon: Medal },
  { value: "4", label: "Black belts achieved", icon: Trophy },
  { value: "100%", label: "Focus on discipline", icon: Target },
];

const PROGRAM_BENEFITS = [
  "Self-defense with confidence",
  "Tournament-focused training",
  "Discipline and routine",
  "Future sports opportunities",
];

const TRAINING_OUTCOMES = [
  {
    icon: Trophy,
    title: "Winning mindset",
    description: "Build focus, stamina, and confidence through practice.",
  },
  {
    icon: Award,
    title: "Experienced coaching",
    description: "Learn with guidance shaped by years of martial arts coaching.",
  },
  {
    icon: ShieldCheck,
    title: "Safe progression",
    description: "Develop skills through age-appropriate training steps.",
  },
];

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: "Three years of wins",
    description: "A record of continuous winners across three years.",
    accent: "from-amber-400 to-orange-500",
  },
  {
    icon: Medal,
    title: "State & national participation",
    description: "Students take part in competitions at state and national levels.",
    accent: "from-sky-500 to-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "Skills beyond the mat",
    description: "Practice self-defense, discipline, and respect.",
    accent: "from-emerald-500 to-teal-600",
  },
];

export default function KaratePage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  return (
    <main className="overflow-hidden bg-[#F4F8FB]">
      <section className="relative isolate overflow-hidden bg-[#07111F] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-red-500/15 blur-[100px]" />
          <div className="absolute -right-36 top-8 h-[32rem] w-[32rem] rounded-full bg-cyan-400/15 blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(135deg,#fff_1px,transparent_1px)] [background-size:44px_44px]" />
        </div>

        <div className="relative mx-auto grid min-h-[620px] max-w-[1240px] items-center gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
            className="relative z-10 max-w-[700px]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-100 shadow-lg shadow-black/10 backdrop-blur-md">
              <Sparkles size={14} className="text-red-300" />
              Martial arts at Vrinda Foundation
            </span>

            <h1 className="mt-7 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Strength in every move.
              <span className="mt-2 block bg-gradient-to-r from-red-200 via-orange-200 to-amber-100 bg-clip-text text-transparent">
                Confidence in every step.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg md:leading-8">
              Taekwondo and Karate training that builds discipline, strength,
              confidence, and a foundation for future opportunities.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {HERO_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <span
                    key={badge.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-sm sm:text-sm"
                  >
                    <Icon size={15} className="text-red-200" />
                    {badge.label}
                  </span>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#00CFC8] px-6 py-3.5 text-sm font-bold text-[#0A2342] shadow-[0_12px_30px_rgba(0,207,200,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100"
              >
                Ask about training
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="#program"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold text-white/90 transition duration-200 hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100"
              >
                Explore the program
                <ArrowDown size={16} />
              </a>
            </div>
          </Motion.div>

          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.12,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-[510px]"
          >
            <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-red-400/20 via-transparent to-cyan-300/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-white/[0.08] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-4">
              <div className="relative overflow-hidden rounded-[23px]">
                <img
                  src={coachPortrait}
                  alt="Coach Narendra Sharma with martial arts students and their trophies"
                  fetchPriority="high"
                  className="h-[280px] w-full object-cover object-center sm:h-[340px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111F]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-red-100">
                    The Vrinda martial arts team
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white sm:text-xl">
                    Progress made together
                  </p>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3">
                {HERO_STATS.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Motion.div
                      key={item.label}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.35,
                        delay: reduceMotion ? 0 : 0.35 + index * 0.08,
                      }}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:block sm:p-4"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-400/15 text-red-200 sm:h-10 sm:w-10">
                        <Icon size={19} />
                      </span>
                      <span className="sm:mt-3 sm:block">
                        <span className="block text-lg font-semibold text-white sm:text-xl">
                          {item.value}
                        </span>
                        <span className="block text-[11px] leading-snug text-white/65 sm:text-xs">
                          {item.label}
                        </span>
                      </span>
                    </Motion.div>
                  );
                })}
              </div>
            </div>
          </Motion.div>
        </div>
      </section>

      <section id="program" className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,207,200,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(19,125,197,0.08),transparent_32%)]" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal reduceMotion={reduceMotion} className="max-w-[560px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-700 shadow-sm">
              <Target size={14} />
              Program focus
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#0A2342] md:text-[44px]">
              Train the body.
              <span className="block text-[#137DC5]">Strengthen the mind.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-slate-600 md:text-base md:leading-8">
              For the past 6 years, Vrinda Foundation School has offered
              professional Taekwondo and Karate training to students in the
              surrounding area. Training supports self-defense, competition,
              discipline, and long-term sports opportunities.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {PROGRAM_BENEFITS.map((point, index) => (
                <Motion.div
                  key={point}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                  className="flex items-center gap-3 rounded-[18px] border border-slate-200/80 bg-white px-4 py-3 shadow-[0_10px_24px_rgba(10,35,66,0.06)]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#E7F7F7] text-[#078F8A]">
                    <CheckCircle2 size={18} />
                  </span>
                  <span className="text-sm font-medium leading-5 text-[#0A2342]">
                    {point}
                  </span>
                </Motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal reduceMotion={reduceMotion}>
            <div className="relative overflow-hidden rounded-[30px] border border-white bg-white p-6 shadow-[0_20px_55px_rgba(10,35,66,0.1)] md:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/20">
                  <Sparkles size={22} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
                    Training outcomes
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#0A2342] md:text-2xl">
                    Growth that reaches beyond the mat
                  </h3>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                {TRAINING_OUTCOMES.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Motion.article
                      key={item.title}
                      initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.35,
                        delay: reduceMotion ? 0 : index * 0.07,
                      }}
                      whileHover={reduceMotion ? undefined : { x: 4 }}
                      className="flex items-start gap-4 rounded-[22px] border border-slate-200/80 bg-[#F8FBFD] p-4 transition-shadow hover:shadow-[0_12px_26px_rgba(10,35,66,0.08)] sm:p-5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#137DC5] shadow-sm">
                        <Icon size={21} />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[#0A2342] sm:text-base">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-slate-600">
                          {item.description}
                        </span>
                      </span>
                    </Motion.article>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-4 py-16 md:px-6 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#F4F8FB_0%,#FFFFFF_45%,#F4F8FB_100%)]" />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal reduceMotion={reduceMotion}>
            <div className="relative overflow-hidden rounded-[30px] border border-slate-200/80 bg-gradient-to-br from-[#0A2342] to-[#12497B] p-7 text-white shadow-[0_22px_55px_rgba(10,35,66,0.17)] sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#00CFC8]/15 blur-3xl" />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-cyan-100">
                  <Medal size={23} />
                </span>
                <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100/80">
                  Coach profile
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight">
                  Coach Narendra Sharma
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  With 27+ years of experience in martial arts, Coach Narendra
                  Sharma has trained hundreds of students and helped them
                  achieve excellence at state and national levels.
                </p>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {["27+ years", "State & national", "Tournament based"].map((item) => (
                    <span
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-3 text-center text-xs font-semibold text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal reduceMotion={reduceMotion}>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-700">
              The person behind the practice
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#0A2342] md:text-[42px]">
              Discipline first.
              <span className="block text-[#137DC5]">Confidence follows.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-slate-600 md:text-base md:leading-8">
              Students are guided to grow steadily with a balance of focus,
              respect, and tournament readiness. The aim is to help every
              student learn at a confident pace while developing skills that
              carry into everyday life.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "27+ years of martial arts experience",
                "State and national-level coaching",
                "Tournament-based training",
                "Four black belt and one brown belt achievers",
              ].map((point, index) => (
                <Motion.div
                  key={point}
                  initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                  className="flex items-center gap-3 rounded-[18px] border border-slate-200/80 bg-white px-4 py-3 shadow-[0_8px_22px_rgba(10,35,66,0.05)]"
                >
                  <CheckCircle2 size={19} className="shrink-0 text-[#0AADA8]" />
                  <span className="text-sm font-medium text-[#0A2342] sm:text-[15px]">
                    {point}
                  </span>
                </Motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal reduceMotion={reduceMotion} className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-800">
              <Trophy size={14} />
              Effort worth celebrating
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#0A2342] md:text-[42px]">
              Achievements & performance
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
              Every competition, new skill, and step forward reflects practice,
              perseverance, and teamwork.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ACHIEVEMENTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Motion.article
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  className="rounded-[26px] border border-slate-200/80 bg-white p-6 shadow-[0_12px_32px_rgba(10,35,66,0.07)] transition-shadow hover:shadow-[0_20px_40px_rgba(10,35,66,0.12)] sm:p-7"
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-md`}>
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[#0A2342]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </Motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal reduceMotion={reduceMotion} className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-700">
              <Medal size={14} />
              Your journey, step by step
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#0A2342] md:text-[42px]">
              From first lesson to black belt
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
              A complete training program from white belt to black belt, with
              steady practice and progress along the way.
            </p>
          </Reveal>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-slate-200 via-red-300 to-slate-200 sm:block" />
            {[
              { number: "01", label: "Start with the basics", detail: "Build foundations, focus, and respect.", color: "bg-slate-100 text-slate-700" },
              { number: "02", label: "Practice and progress", detail: "Grow technique and confidence with consistency.", color: "bg-red-50 text-red-700" },
              { number: "03", label: "Work toward mastery", detail: "Continue the journey from white belt to black belt.", color: "bg-[#0A2342] text-white" },
            ].map((step, index) => (
              <Motion.article
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="relative z-10 rounded-[24px] border border-slate-200/80 bg-[#F8FBFD] p-6 text-center shadow-[0_10px_28px_rgba(10,35,66,0.06)]"
              >
                <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full border-4 border-white text-sm font-bold shadow-md ${step.color}`}>
                  {step.number}
                </span>
                <h3 className="mt-5 text-base font-semibold text-[#0A2342]">
                  {step.label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
              </Motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6 md:py-24">
        <Reveal reduceMotion={reduceMotion} className="mx-auto max-w-[1000px]">
          <div className="relative isolate overflow-hidden rounded-[30px] bg-gradient-to-br from-[#07111F] via-[#0A2342] to-[#12497B] p-7 text-center text-white shadow-[0_24px_65px_rgba(10,35,66,0.2)] sm:p-10 md:p-14">
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-red-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cyan-300/15 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100">
                <Sparkles size={14} />
                Skills for the future
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-tight md:text-[42px]">
                More than self-defense. A path to opportunity.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
                Martial arts can open doors to sports opportunities, scholarships,
                and more. We help students prepare for competition while
                developing the focus and confidence to pursue their goals.
              </p>
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0A2342] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100"
              >
                Get in touch about training
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

function Reveal({ children, className = "", reduceMotion }) {
  return (
    <Motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
    >
      {children}
    </Motion.div>
  );
}
