import { useState } from "react";
import { X, User, Phone, BookOpen, MessageSquare } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";

export default function AdmissionFormModal({ isOpen, onClose }) {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    class: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setForm({ name: "", phone: "", class: "", message: "" });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">

      {/* BACKDROP */}
      <Motion.div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
      />

      {/* MODAL */}
      <Motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admission-form-title"
        className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl md:p-8"
        initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
      >

        {/* CLOSE */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close admission form"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-slate-100 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137DC5]"
        >
          <X size={20} />
        </button>

        {/* SUCCESS STATE */}
        {submitted ? (
          <div className="text-center py-10">
            <div className="text-green-600 text-3xl">✔</div>
            <h3 className="mt-3 text-lg font-semibold text-[#0A2342]">
              Application Submitted!
            </h3>
            <p className="text-sm mt-2 text-gray-500">
              We will contact you shortly
            </p>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <h2 id="admission-form-title" className="text-center text-xl font-semibold text-[#0A2342] md:text-2xl">
              Apply for Admission
            </h2>

            <p className="text-center text-sm text-gray-500 mt-1">
              Fill details and we’ll contact you
            </p>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">

              {/* NAME */}
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#00CFC8]">
                <User size={16} className="text-gray-400 mr-2" />
                <input
                  aria-label="Student name"
                  placeholder="Student Name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full outline-none text-sm"
                />
              </div>

              {/* PHONE */}
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#00CFC8]">
                <Phone size={16} className="text-gray-400 mr-2" />
                <input
                  aria-label="Phone number"
                  type="tel"
                  inputMode="tel"
                  placeholder="Phone Number"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full outline-none text-sm"
                />
              </div>

              {/* CLASS */}
              <div className="flex items-center border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#00CFC8]">
                <BookOpen size={16} className="text-gray-400 mr-2" />
                <input
                  aria-label="Class"
                  placeholder="Class (e.g. 6th, 10th)"
                  required
                  value={form.class}
                  onChange={(e) =>
                    setForm({ ...form, class: e.target.value })
                  }
                  className="w-full outline-none text-sm"
                />
              </div>

              {/* MESSAGE */}
              <div className="flex items-start border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#00CFC8]">
                <MessageSquare size={16} className="text-gray-400 mr-2 mt-1" />
                <textarea
                  aria-label="Message (optional)"
                  placeholder="Message (optional)"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full outline-none text-sm resize-none"
                  rows={3}
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#0A2342] to-[#137DC5] text-white py-3 rounded-lg font-medium hover:scale-[1.02] transition"
              >
                Submit Application
              </button>

            </form>
          </>
        )}
      </Motion.div>
    </div>
  );
}