import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import schoolPlayground from "../../assets/images/vfs-hero-section/vfs3.jpg";
import schoolCommunity from "../../assets/school_gallery/gallery1.jpg";
import studentAchievement from "../../assets/school_gallery/gallery3.jpg";

const LEARNING_APPROACH = [
  "Concept-based learning that builds strong foundations",
  "English communication woven into everyday learning",
  "Preparation for NEET, JEE, and competitive exams",
  "Interactive, activity-based classroom experiences",
];

export default function AboutM2MFerriesSection() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="school-story"
      className="scroll-mt-20 overflow-hidden bg-white px-4 py-16 md:px-6 md:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="absolute -left-8 top-12 h-48 w-48 rounded-full bg-cyan-100/70 blur-3xl" />
          <div className="absolute -right-5 bottom-4 h-48 w-48 rounded-full bg-sky-100 blur-3xl" />

          <div className="relative grid h-[420px] grid-cols-[1.05fr_0.95fr] grid-rows-2 gap-3 sm:h-[500px] sm:gap-4">
            <div className="relative row-span-2 overflow-hidden rounded-[26px] shadow-[0_20px_45px_rgba(10,35,66,0.16)] sm:rounded-[32px]">
              <img
                src={studentAchievement}
                alt="A Vrinda Foundation School student celebrating an achievement"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A33]/75 to-transparent p-4 pt-12 sm:p-5 sm:pt-16">
                <p className="text-sm font-semibold text-white sm:text-base">
                  Every milestone matters
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] shadow-[0_16px_34px_rgba(10,35,66,0.12)] sm:rounded-[28px]">
              <img
                src={schoolPlayground}
                alt="Play and activity space at Vrinda Foundation School"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>

            <div className="overflow-hidden rounded-[22px] shadow-[0_16px_34px_rgba(10,35,66,0.12)] sm:rounded-[28px]">
              <img
                src={schoolCommunity}
                alt="Students taking part in a school community gathering"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>

            <div className="absolute -bottom-5 right-4 inline-flex items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_12px_30px_rgba(10,35,66,0.12)] sm:right-6 sm:px-5">
              <Sparkles size={17} className="text-[#00A9A3]" />
              <span className="text-xs font-semibold text-[#0A2342] sm:text-sm">
                Learning, belonging, becoming
              </span>
            </div>
          </div>
        </Motion.div>

        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="pt-4 lg:pt-0"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CDE9EF] bg-[#F0FBFC] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#087E89]">
            <Sparkles size={14} />
            How we help students thrive
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#0A2342] md:text-[44px]">
            More than lessons.
            <span className="block text-[#137DC5]">A foundation for life.</span>
          </h2>

          <p className="mt-5 text-[15px] leading-7 text-slate-600 md:text-base md:leading-8">
            We believe meaningful learning begins with understanding. Our
            teachers help students ask questions, connect ideas, and take pride
            in steady progress.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600 md:text-base md:leading-8">
            From classroom activities to academic guidance, we work to create an
            encouraging environment where children can discover their strengths
            and prepare for the opportunities ahead.
          </p>

          <ul className="mt-7 space-y-3.5">
            {LEARNING_APPROACH.map((item, index) => (
              <Motion.li
                key={item}
                initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
                className="flex items-start gap-3 text-sm leading-6 text-[#29435D] sm:text-[15px]"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[#0AADA8]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </Motion.li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => navigate("/admissions")}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#0A2342] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(10,35,66,0.17)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#137DC5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137DC5]"
          >
            Discover admissions
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Motion.div>
      </div>
    </section>
  );
}
