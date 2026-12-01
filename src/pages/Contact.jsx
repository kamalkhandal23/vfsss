import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import ThankYouPopup from "../components/ui/ThankYouPopup";

const queryTypeOptions = [
  "Admission Enquiry",
  "Fee Structure",
  "NEEV Batch",
  "Transport Enquiry",
  "General Enquiry",
];

const contactDetails = [
  {
    icon: Phone,
    label: "Call our office",
    value: "+91 9001700414",
    note: "Mon–Sat, 9:00 AM–4:00 PM",
    href: "tel:+919001700414",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "info@vrindafoundation.com",
    note: "Replies within one working day",
    href: "mailto:info@vrindafoundation.com",
  },
  {
    icon: MapPin,
    label: "Visit the school",
    value: "Sujangarh Road, Jaswantgarh",
    note: "Rajasthan 341304",
    href: "https://maps.google.com/?q=Sujangarh+Road,+Jaswantgarh,+Rajasthan+341304",
  },
];

const fieldClass =
  "mt-2 w-full rounded-2xl border border-[#D9E4EF] bg-[#F8FBFE] px-4 py-3.5 text-sm text-[#0A2342] outline-none transition duration-200 placeholder:text-[#90A0B2] hover:border-[#B9CDE0] focus:border-[#137DC5] focus:bg-white focus:ring-4 focus:ring-[#137DC5]/10";

const labelClass =
  "text-sm font-semibold text-[#243B53]";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    queryType: queryTypeOptions[0],
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!formData.queryType) nextErrors.queryType = "Choose a topic for your message.";
    if (!formData.message.trim()) nextErrors.message = "Please add a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setShowPopup(true);
    setFormData({
      name: "",
      phone: "",
      queryType: queryTypeOptions[0],
      message: "",
    });
  };

  return (
    <main className="relative overflow-hidden bg-[#F4F8FB]">
      <section className="relative isolate overflow-hidden bg-[#071A33] px-4 pb-20 pt-16 text-white md:px-6 md:pb-24 md:pt-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(0,207,200,0.2),transparent_35%),radial-gradient(ellipse_at_5%_90%,rgba(19,125,197,0.3),transparent_40%)]" />
        <Motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full border border-white/10"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute left-12 top-8 h-5 w-5 rounded-full bg-cyan-200/80 shadow-[0_0_30px_rgba(103,232,249,0.8)]" />
        </Motion.div>

        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: "easeOut" }}
          className="relative mx-auto grid max-w-[1180px] items-end gap-10 md:grid-cols-[1fr_auto]"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100 backdrop-blur-md">
              <Sparkles size={14} />
              We’re here to help
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              Let’s start a
              <span className="block bg-gradient-to-r from-cyan-200 to-teal-200 bg-clip-text text-transparent">
                conversation.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:text-lg md:leading-8">
              Questions about admissions, fees, or life at school? Tell us what
              you need and our team will help you find the right next step.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0A2342] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              Send a message
              <ArrowDown size={16} />
            </a>
            <a
              href="tel:+919001700414"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              <Phone size={16} />
              Call us
            </a>
          </div>
        </Motion.div>
      </section>

      <section className="relative z-10 mx-auto -mt-7 max-w-[1180px] px-4 pb-16 md:-mt-9 md:px-6 md:pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;
            const external = item.href.startsWith("https:");

            return (
              <Motion.a
                key={item.label}
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="group flex min-w-0 items-start gap-4 rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_12px_34px_rgba(10,35,66,0.08)] transition-shadow hover:shadow-[0_20px_40px_rgba(10,35,66,0.13)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137DC5] sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#E5F8FB] to-[#E8F0FF] text-[#137DC5] transition-transform duration-300 group-hover:scale-105">
                  <Icon size={21} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0A2342]">{item.label}</span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-slate-400 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#137DC5]"
                    />
                  </span>
                  <span className="mt-1 block break-words text-sm font-medium text-[#31516F]">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">{item.note}</span>
                </span>
              </Motion.a>
            );
          })}
        </div>

        <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <Motion.aside
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0A2342] via-[#0D345D] to-[#137DC5] p-7 text-white shadow-[0_22px_60px_rgba(10,35,66,0.17)] md:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-9 h-44 w-44 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#00CFC8]/15 blur-3xl" />

            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-cyan-100">
                <MessageCircle size={22} />
              </span>
              <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-100/80">
                A real person, ready to help
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight">
                Let’s make it easy to connect.
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/75">
                Reach out for admission guidance, fee information, or school
                support. We’ll make sure your question gets to the right team.
              </p>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Clock3 size={17} className="text-cyan-200" />
                  School office hours
                </div>
                <p className="mt-2 text-sm text-white/75">
                  Monday to Saturday, 9:00 AM–4:00 PM
                </p>
              </div>

              <a
                href="tel:+919001700414"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
              >
                Speak with our team
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Motion.aside>

          <Motion.section
            id="contact-form"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="scroll-mt-24 rounded-[28px] border border-[#D9E4EF] bg-white p-6 shadow-[0_22px_60px_rgba(15,45,58,0.07)] sm:p-8 md:p-9"
          >
            <div className="flex items-start gap-4 border-b border-[#E6EDF4] pb-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#E8F7FA] text-[#137DC5]">
                <Send size={20} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B7E95]">
                  Send us a message
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#0A2342] sm:text-2xl">
                  We’ll help you take the next step
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#60748D]">
                  Choose a topic and share a few details. We’ll be in touch.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.name && <FieldError id="contact-name-error">{errors.name}</FieldError>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelClass}>Phone number</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className={fieldClass}
                  />
                  {errors.phone && <FieldError id="contact-phone-error">{errors.phone}</FieldError>}
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className={labelClass}>What can we help with?</legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {queryTypeOptions.map((option) => {
                    const selected = formData.queryType === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setFormData((current) => ({ ...current, queryType: option }));
                          setErrors((current) => ({ ...current, queryType: "" }));
                        }}
                        className={`rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137DC5] ${
                          selected
                            ? "border-[#0A2342] bg-[#0A2342] text-white shadow-[0_8px_20px_rgba(10,35,66,0.16)]"
                            : "border-[#D9E4EF] bg-[#F8FBFE] text-[#31516F] hover:border-[#9DB6D1] hover:bg-white"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {errors.queryType && <FieldError id="contact-query-error">{errors.queryType}</FieldError>}
              </fieldset>

              <div className="mt-6">
                <label htmlFor="contact-message" className={labelClass}>Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us a little about what you need..."
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${fieldClass} min-h-[145px] resize-y`}
                />
                {errors.message && <FieldError id="contact-message-error">{errors.message}</FieldError>}
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-[#E6EDF4] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-5 text-[#60748D]">
                  Your details are only used to respond to your enquiry.
                </p>
                <button
                  type="submit"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0A2342] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(10,35,66,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#137DC5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137DC5]"
                >
                  Send message
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Motion.section>
        </div>
      </section>

      {showPopup && <ThankYouPopup onClose={() => setShowPopup(false)} />}
    </main>
  );
}

function FieldError({ children, id }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {children}
    </p>
  );
}
