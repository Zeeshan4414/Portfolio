// Phase 3 — edited version (PREPARATION ONLY, not applied, nothing pushed).
// Source: main @ e2df5c36, src/pages/Portfolio.jsx.
// Changes vs main:
// - Deleted the fake 1200ms preloader: no `loading` state, no setTimeout,
//   no `l-ping` loader, no `ping.register()` from ldrs. Content renders
//   as soon as React mounts.
// - Deleted the Matrix rain canvas (<CodingBackground />) and the three
//   floating blobs (blob-one/two/three) — default: delete, per plan.
// - KEPT the scroll-progress bar: it is useScroll + scaleX, transform-only.
// - Everything else (theme toggle, nav, section order) unchanged.

import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../features/portfolio/components/Hero';
import About from '../features/portfolio/components/About';
import Services from '../features/portfolio/components/Services';
import ScrollToTopButton from '../components/ui/ScrollToTop';
import Theme from '../components/ui/ThemeToggle';
import '../styles/Theme.css';
import '../App.css';
import Footer from '../components/layout/Footer';
import ContactForm from '../features/portfolio/components/Contact';
import Projects from '../features/portfolio/components/Projects';
import Experience from '../features/portfolio/components/Experience';
import { motion, useScroll } from 'framer-motion';

const Portfolio = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const { scrollYProgress } = useScroll();

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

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
    { name: 'Services', ref: '#services' },
    { name: 'Projects', ref: '#projects' },
    { name: 'Contact', ref: '#contact' },
  ];

  return (
    <>
      {/* Scroll Progress Bar — kept: useScroll + scaleX is transform-only */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-400 via-orange-500 to-indigo-500 origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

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
        <Hero />
        <About />
        <Experience />
        <Services />
        <Projects />
        <ContactForm />
        <ScrollToTopButton />
        <Footer navItems={navItems} isMainNavbar={true}/>
      </div>

    </>
  );

}

export default Portfolio;
