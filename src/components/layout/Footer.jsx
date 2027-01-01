// Phase 3.5 v20 stylish editorial (PREPARATION ONLY): oversized
// muted-gradient wordmark band between hairlines + faint grain
// overlay (.footer-wordmark / .grain in index.css). The big text
// is an aria-hidden decorative duplicate — Wordmark, links and
// the dynamic copyright year are unchanged.
// Phase 3.5 v15 Part A — premium footer (PREPARATION ONLY).
// Content, links (incl. placeholder Twitter) and copyright year
// are byte-unchanged; only presentation: full-bleed grounded
// surface (was reading as an inset card inside .cont), top
// hairline, smaller logo with no animate-pulse, meta-style
// headings, accent hover (green retired), bordered circular
// social buttons with labels, refined copyright bar.
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import Wordmark from '../ui/Wordmark';

const linkClass =
  'text-sm text-white/65 transition-colors duration-200 hover:text-[color:var(--accent-text-on-dark)]';
const headingClass =
  'mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/45';
const socialClass =
  'grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors duration-200 hover:border-[color:var(--accent-mid)] hover:bg-white/5 hover:text-white';

const Footer = () => {
  return (
    <footer className="footer-full-bleed relative overflow-hidden border-t border-white/10 bg-[color:var(--surface-footer)] text-white">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
      <div className="section-shell relative grid grid-cols-1 gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:gap-10 md:py-16">

        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <Wordmark size="lg" tone="dark" />
          <p className="mt-5 max-w-xs text-sm italic leading-relaxed text-white/55">&quot;Coding is not just a skill, it&apos;s a way to create future solutions.&quot;</p>
        </div>

        <div className="flex flex-col items-center md:items-start md:pt-2">
          <h4 className={headingClass}>Sections</h4>
          <div className="grid grid-cols-2 gap-x-12 gap-y-3">
            <ul className="space-y-3">
              <li>
                <a href="#home" className={linkClass}>Home</a>
              </li>
              <li>
                <a href="#about" className={linkClass}>About</a>
              </li>
              <li>
                <a href="#services" className={linkClass}>Expertise</a>
              </li>
            </ul>
            <ul className="space-y-3">
              <li>
                <a href="#projects" className={linkClass}>Projects</a></li><li><a href="#experience" className={linkClass}>Experience</a>
              </li>
              <li>
                <a href="#contact" className={linkClass}>Contact</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-start md:pt-2">
          <h4 className={headingClass}>Follow Me</h4>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="https://github.com/Zeeshan4414" target="_blank" rel="me noopener noreferrer" aria-label="GitHub" className={socialClass}>
              <FaGithub size={17} />
            </a>
            <a href="https://www.linkedin.com/in/zeeshanahmad4414-dev/" target="_blank" rel="me noopener noreferrer" aria-label="LinkedIn" className={socialClass}>
              <FaLinkedin size={17} />
            </a>
            <a href="https://twitter.com/your-username" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className={socialClass}>
              <FaTwitter size={17} />
            </a>
            <a href="https://facebook.com/profile.php?id=100044468180622" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={socialClass}>
              <FaFacebook size={17} />
            </a>
            <a href="https://www.instagram.com/zeeshan_ahmad_4414/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialClass}>
              <FaInstagram size={17} />
            </a>
          </div>
        </div>
      </div>

      {/* v20 oversized wordmark band: decorative duplicate of
          the name above, muted gradient, hairline on top. */}
      <div aria-hidden="true" className="relative border-t border-white/10">
        <p className="footer-wordmark section-shell select-none whitespace-nowrap py-8 text-center md:py-10 md:text-left">
          Zeeshan Ahmad<span className="[-webkit-text-fill-color:var(--accent-mid)]">.</span>
        </p>
      </div>

      <div className="relative border-t border-white/10">
        <p className="section-shell py-5 pr-20 sm:pr-24 text-center text-xs text-white/45 md:text-left">Copyright &copy; {new Date().getFullYear()} <span className='font-semibold text-white/70 transition-colors duration-200 hover:text-[color:var(--accent-text-on-dark)] hover:underline cursor-pointer'>Zeeshan Inc</span>. All Rights Reserved. Designed and built by Zeeshan Ahmad with React, Tailwind CSS and Framer Motion, deployed on Vercel.</p>
      </div>
    </footer>
  );
};

export default Footer;
