// Phase 3.5 v20 stylish editorial pass (PREPARATION ONLY):
// numbered section head (Head number="05", API updated in
// parallel); both panels join the .premium-card system with a
// translucent glass surface, inset ring and one-accent gradient
// hairline on the top edge; socials gain a glass fill and a
// motion-safe lift. No backdrop-blur, no blanket transition.
// Filled three-zone layout, socials, wordmark, location text,
// links, form logic and the send call are untouched. The unused
// FaPhoneAlt import was dropped.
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

import { useRef, useState } from "react";
import Head from "../../../components/ui/Head";
import { sendContactMessage } from "../../../services/email.js";
import Reveal from "../../../components/ui/Reveal";
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import Wordmark from "../../../components/ui/Wordmark";

// v18: socials reuse the exact profile links already in
// Footer.jsx (placeholder Twitter deliberately not duplicated).
const contactSocialClass =
  "grid h-11 w-11 place-items-center rounded-full border border-black/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.03] shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-gray-600 dark:text-gray-300 transition-[transform,color,border-color,background-color] duration-200 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent-mid)] hover:bg-[var(--accent-soft-bg)] hover:text-[var(--accent-text-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)]";

const ContactForm = () => {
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
    sendContactMessage(form.current)
      .then(
        (result) => {
          console.log(result.text);
          setStatus({ type: "success", message: "Thank you for your message! Your email has been sent." }); setTimeout(() => setStatus({ type: "", message: "" }), 6000);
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
      <Head name="Contact Me" number="05" width="md:w-[460px]" />

      <div className="w-full max-w-6xl mt-4 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Side: Contact Information Cards */}
        <Reveal
          delay={0}
          className="md:col-span-5 flex flex-col gap-6 w-full h-full"
        >
          {/* v18: three-zone distribution fills the form-height
              card without inventing content — top: heading +
              availability (same line as Hero), middle: contact
              rows, bottom: socials (Footer links) + wordmark.
              Subtle accent ink mesh + ghost monogram give the
              middle atmosphere instead of a void. */}
          <div className="premium-card relative h-full overflow-hidden flex flex-col justify-between gap-10 p-7 sm:p-9 rounded-[28px] bg-white/85 dark:bg-white/[0.04] border-black/[0.08] dark:border-white/10 ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_36px_-16px_rgba(0,0,0,0.26)]">
            {/* One-accent gradient hairline, top edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(to right, transparent, var(--accent-mid), transparent)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(22rem 16rem at 112% -8%, var(--accent-soft-bg), transparent 68%), radial-gradient(18rem 14rem at -12% 108%, var(--accent-soft-bg), transparent 70%)',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none text-[11rem] font-black leading-none text-black/[0.035] dark:text-white/[0.04]"
            >
              Z
            </span>

            <div className="relative">
              <h3 className="text-[1.75rem] font-semibold tracking-tight text-gray-900 dark:text-white">Let&rsquo;s Connect</h3>
              <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-black/[0.07] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-gray-600 dark:text-gray-300">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
                Available for Freelance &amp; Remote Work
              </p>
            </div>

            <div className="relative flex flex-col">
              <div className="flex items-center gap-4 py-7 border-t border-black/[0.07] dark:border-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-soft)] bg-[var(--accent-soft-bg)] shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-[var(--accent-text-color)]">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-semibold font-mono uppercase tracking-[0.14em] mb-1">Email Me</p>
                  <a href="mailto:zeeshanahmad4414@gmail.com" className="text-[15px] font-semibold text-gray-800 dark:text-gray-100 break-all underline decoration-black/15 dark:decoration-white/20 underline-offset-4 hover:text-[var(--accent-text-color)] hover:decoration-[var(--accent-mid)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)] rounded-sm">
                    zeeshanahmad4414@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 py-7 border-t border-b border-black/[0.07] dark:border-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-soft)] bg-[var(--accent-soft-bg)] shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-[var(--accent-text-color)]">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 font-semibold font-mono uppercase tracking-[0.14em] mb-1">Location</p>
                  <span className="text-[15px] font-semibold text-gray-800 dark:text-gray-100">
                    Punjab, Pakistan
                  </span>
                </div>
              </div>
            </div>

            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mb-3.5 text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-600 dark:text-gray-400">Follow Me</p>
                <div className="flex gap-2.5">
                  <a href="https://github.com/Zeeshan4414" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={contactSocialClass}>
                    <FaGithub size={17} />
                  </a>
                  <a href="https://www.linkedin.com/in/zeeshanahmad4414-dev/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={contactSocialClass}>
                    <FaLinkedin size={17} />
                  </a>
                  <a href="https://facebook.com/profile.php?id=100044468180622" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={contactSocialClass}>
                    <FaFacebook size={17} />
                  </a>
                  <a href="https://www.instagram.com/zeeshan_ahmad_4414/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={contactSocialClass}>
                    <FaInstagram size={17} />
                  </a>
                </div>
              </div>
              <Wordmark />
            </div>
          </div>
        </Reveal>

        {/* Right Side: Contact Form Card */}
        <Reveal
          delay={0.1}
          className="md:col-span-7 w-full h-full"
        >
          <div className="premium-card relative h-full overflow-hidden p-7 sm:p-8 rounded-[28px] bg-white/85 dark:bg-white/[0.04] border-black/[0.08] dark:border-white/10 ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_36px_-16px_rgba(0,0,0,0.26)]">
            {/* One-accent gradient hairline, top edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(to right, transparent, var(--accent-mid), transparent)",
              }}
            />
          <form ref={form} onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-600 dark:text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  name="name1"
                  value={formData.name1}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                  id="contact-name" placeholder="Name"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-600 dark:text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  name="emailFrom"
                  value={formData.emailFrom}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                  id="contact-email" placeholder="Email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-600 dark:text-gray-400 mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
                id="contact-subject" placeholder="Subject"
                required
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="contact-message" className="block text-[11px] font-semibold font-mono uppercase tracking-[0.14em] text-gray-600 dark:text-gray-400 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                id="contact-message" placeholder="Message"
                className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-3 resize-none leading-7 text-[15px] text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-mid)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-[border-color,box-shadow] duration-200"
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
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live={status.type === "error" ? "assertive" : "polite"}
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
