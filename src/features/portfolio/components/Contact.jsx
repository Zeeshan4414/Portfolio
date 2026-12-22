// Phase 3.5 v15 premium pass (PREPARATION ONLY): boxed inputs with
// static meta labels, accent focus ring, hairline cards (blur removed
// from the Reveal wrapper — it repaints per entrance frame), accent
// submit hierarchy, inline aria-live feedback replacing the old popup.
// Send call, field names and text unchanged.
// Phase 3 — edited version (PREPARATION ONLY, not applied, nothing pushed).
// Source: main @ e2df5c36, src/features/portfolio/components/Contact.jsx.
// Changes vs main:
// - The two side panels' motion.divs (initial x: -40 / +40 slides) are now
//   the shared <Reveal> (delays 0 / 0.1), same classes otherwise.
// - The submit motion.button (whileHover scale 1.03 / whileTap 0.98) is
//   now a plain <button> with hover:scale-[1.03] active:scale-[0.98]
//   (transform-only, same values, CSS instead of JS animation).
// - The sending icon's animate-pulse gets motion-reduce:animate-none, so
//   it is static under prefers-reduced-motion (the index.css baseline
//   also covers it).
// - EmailJS call, form logic, alert() feedback, text and all other
//   classes are UNCHANGED — EmailJS is Phase 4 scope, not Phase 3.

import React, { useRef, useState } from "react";
import Head from "../../../components/ui/Head";
import emailjs from "emailjs-com";
import Reveal from "../../../components/ui/Reveal";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";

const ContactForm = ({ theme }) => {
  const [formData, setFormData] = useState({
    name1: "",
    emailFrom: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const form = useRef();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    emailjs
      .sendForm(
        "service_xfhn0ub",
        "template_ymz242y",
        form.current,
        "LN0xcbti0KzM2g5eA"
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus({ type: "success", message: "Thank you for your message! Your email has been sent." });
          setFormData({ name1: "", emailFrom: "", subject: "", message: "" });
        },
        (error) => {
          console.log("EmailJS Error:", error.text);
          setStatus({ type: "error", message: "There was an issue sending your message. Please try again later." });
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div id="contact" className="mt-14 md:mt-20 mb-14 md:mb-20 flex flex-col justify-center items-center px-4">
      <Head name="Contact Me" width="md:w-[460px]" />

      <div className="w-full max-w-6xl mt-4 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Side: Contact Information Cards */}
        <Reveal
          delay={0}
          className="md:col-span-5 flex flex-col gap-6 w-full h-full"
        >
          {/* v17: content distributed over the full card height
              (justify-between + hairline-separated rows) instead
              of a centred cluster with void above/below. Same
              content, no invented rows. */}
          <div className="h-full flex flex-col justify-between gap-10 p-7 sm:p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-black/[0.10] dark:border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_36px_-16px_rgba(0,0,0,0.26)]">
            <h3 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Let's Connect</h3>
            <div className="flex flex-col">
              <div className="flex items-center gap-4 py-6 border-t border-black/[0.07] dark:border-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[var(--accent-text-color)]">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold font-mono uppercase tracking-[0.14em] mb-1">Email Me</p>
                  <a href="mailto:zeeshanahmad4414@gmail.com" className="text-[15px] font-semibold text-gray-800 dark:text-gray-100 break-all underline decoration-black/15 dark:decoration-white/20 underline-offset-4 hover:text-[var(--accent-text-color)] hover:decoration-[var(--accent-mid)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] rounded-sm">
                    zeeshanahmad4414@gmail.com
                  </a>
                </div>
              </div>

              {/* <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/10 text-green-500 rounded-2xl">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold font-mono uppercase tracking-[0.14em] mb-1">WhatsApp</p>
                  <a href="https://wa.me/qr/ZTM6KULLWXRZH1" target="_blank" rel="noreferrer" className="text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-green-500 transition-colors">
                    +92 320 4042514
                  </a>
                </div>
              </div> */}

              <div className="flex items-center gap-4 py-6 border-t border-b border-black/[0.07] dark:border-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[var(--accent-text-color)]">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold font-mono uppercase tracking-[0.14em] mb-1">Location</p>
                  <span className="text-[15px] font-semibold text-gray-800 dark:text-gray-100">
                    Lahore, Punjab, Pakistan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Side: Contact Form Card */}
        <Reveal
          delay={0.1}
          className="md:col-span-7 w-full h-full"
        >
          <div className="h-full p-7 sm:p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-black/[0.10] dark:border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_36px_-16px_rgba(0,0,0,0.26)]">
          <form ref={form} onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  name="name1"
                  value={formData.name1}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                  id="contact-name" placeholder="Name"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  name="emailFrom"
                  value={formData.emailFrom}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                  id="contact-email" placeholder="Email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400 mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                id="contact-subject" placeholder="Subject"
                required
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="contact-message" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                id="contact-message" placeholder="Message"
                className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 resize-none leading-7 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                required
              />
            </div>

            <div className="pt-2 flex flex-col items-stretch sm:items-end gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 bg-[var(--accent-strong)] text-white text-sm font-semibold tracking-wide py-3.5 px-8 rounded-xl shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)] transition-[transform,filter] duration-300 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] focus-visible:ring-offset-2"
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <FaPaperPlane size={14} className={isSubmitting ? "animate-pulse motion-reduce:animate-none" : ""} />
              </button>
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`w-full rounded-xl border px-4 py-3 text-sm leading-6 ${
                    status.type === "success"
                      ? "border-[var(--accent-soft)] bg-black/[0.02] dark:bg-white/[0.03] text-[var(--accent-text-color)]"
                      : "border-red-300/60 dark:border-red-400/30 bg-red-50/60 dark:bg-red-400/10 text-red-700 dark:text-red-300"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </div>
          </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default ContactForm;
