// Phase 3.5 — edited version (PREPARATION ONLY, not applied, nothing pushed).
// Base: Phase 3 Portfolio.jsx. Phase 3.5 (Lift 2): accent state lives
// here, persisted like the theme, applied as data-accent on <html>
// (CSS variables in index.css), passed to Hero's accent dots; the
// scroll-progress bar uses the accent colour. No auto-advance. Also
// dropped the pre-existing unused ThemeToggle import (Navbar renders
// the toggle; the component was imported but never used).
// Phase 3 changes kept:
// Source: main @ e2df5c36, src/pages/Portfolio.jsx.
// Changes vs main:
// - Deleted the fake 1200ms preloader: no `loading` state, no setTimeout,
//   no `l-ping` loader, no `ping.register()` from ldrs. Content renders
//   as soon as React mounts.
// - Deleted the Matrix rain canvas (<CodingBackground />) and the three
//   floating blobs (blob-one/two/three) — default: delete, per plan.
// - KEPT the scroll-progress bar: it is useScroll + scaleX, transform-only.
// - Everything else (theme toggle, nav, section order) unchanged.

import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../features/portfolio/components/Hero';
import About from '../features/portfolio/components/About';
import Services from '../features/portfolio/components/Services';
import ScrollToTopButton from '../components/ui/ScrollToTop';
import '../styles/Theme.css';
import '../App.css';
import Footer from '../components/layout/Footer';
import ContactForm from '../features/portfolio/components/Contact';
import Projects from '../features/portfolio/components/Projects';
import Experience from '../features/portfolio/components/Experience';
import { motion, useScroll } from 'framer-motion';
import { getAllContent } from '../services/api.js';

const stripJunior=(v,k='')=>typeof v==='string'?(/role|title/i.test(k)?v.split('Junior ').join(''):v):Array.isArray(v)?v.map((x)=>stripJunior(x,k)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,stripJunior(b,a)])):v; const Portfolio = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [accent, setAccent] = useState(() => {
    const saved = localStorage.getItem('accent');
    return ['indigo', 'emerald', 'rose'].includes(saved) ? saved : 'indigo';
  });
  const { scrollYProgress } = useScroll();
  const [content, setContent] = useState(() => { try { const cached = JSON.parse(localStorage.getItem('portfolio-content-v2') || 'null'); const sections = cached?.sections; return sections && typeof sections === 'object' && !Array.isArray(sections) ? stripJunior(sections) : null; } catch { return null; } });
  // CMS content with bundled fallback: render bundled data instantly,
  // swap in API sections only if they arrive within 3s and are
  // non-empty. Any failure leaves the site exactly as today.
  useEffect(() => {
    let alive = true;
    getAllContent(3000)
      .then((data) => {
        if (!alive || !data || typeof data !== 'object') return;
        // API returns { content: { hero, personal, ... }, updatedAt };
        // sections live under .content (tolerate a flat shape too).
        const sections = stripJunior(data.content ?? data);
        if (!sections || typeof sections !== 'object' || Array.isArray(sections)) return;
        setContent(sections);
        try { localStorage.setItem('portfolio-content-v2', JSON.stringify({ savedAt: Date.now(), sections })); localStorage.removeItem('portfolio-content-v1'); } catch { /* quota/private mode: cache is only a first-paint optimisation */ }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem('accent', accent);
  }, [accent]);

  // Phase 3.5 v5: fresh load at /#services (etc.) stayed at the hero
  // because the browser tries the anchor before React renders the
  // sections, so the target does not exist yet. After mount, if the
  // hash names a known section, jump to it once. scrollIntoView
  // honours the CSS scroll-margin-top, so the heading + splash land
  // clear of the sticky navbar. Instant behaviour: no smooth-scroll
  // journey from the hero on first load (also correct for
  // reduced-motion). No hash / unknown hash: untouched, normal load.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    const sections = ['about', 'experience', 'services', 'projects', 'contact'];
    if (!sections.includes(id)) return;
    const jump = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    };
    // Double rAF: wait for first paint/layout of all sections.
    const raf = requestAnimationFrame(() => requestAnimationFrame(jump));
    // Late layout (fonts/images) can shift the target; one short
    // correction, only while the hash still points at this section.
    const timer = setTimeout(() => {
      if (window.location.hash === `#${id}`) jump();
    }, 300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const navItems = [
    { name: 'Home', ref: '#' },
    { name: 'About', ref: '#about' },
    { name: 'Experience', ref: '#experience' },
    { name: 'Expertise', ref: '#services' },
    { name: 'Projects', ref: '#projects' },
    { name: 'Contact', ref: '#contact' },
  ];

  return (
    <>
      {/* Scroll Progress Bar — kept: useScroll + scaleX is transform-only */}
      <motion.div
        className="accent-bg fixed top-0 left-0 right-0 h-1.5 origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="cont">

        <Navbar
          navItems={navItems}
          buttonText="Get Started"
          buttonPath='/ZeeshanAhmad4414/Admin'
          isMainNavbar={true}
          isDashboard={false}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <main id="main-content" tabIndex={-1}>
          <Hero accent={accent} setAccent={setAccent} content={content?.hero} />
          <About content={content?.personal} skills={content?.skills} />
          <Experience items={content?.experience} />
          <Services items={content?.services} />
          <Projects items={content?.projects} />
          <ContactForm />
        </main>
        <ScrollToTopButton />
        <Footer navItems={navItems} isMainNavbar={true}/>
      </div>

    </>
  );

}

export default Portfolio;
