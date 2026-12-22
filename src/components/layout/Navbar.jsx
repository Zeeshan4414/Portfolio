// Phase 3.5 v15 Part A — premium navbar chrome (PREPARATION ONLY).
// Logic unchanged (scroll state, logout/navigate, mobile toggle);
// only presentation: glass pill aligned to the 72rem shell, sane
// logo height inside the bar, 14px medium links with the accent
// underline sweep from index.css (orange gradient underline and
// orange CTA retired — the accent switcher is the one brand
// colour), light+dark mobile panel, labelled menu button.
// Surfaces/borders/shadows: Navbar.css + tokens in index.css.
import React, { useState, useEffect } from "react";
import logo from '../../assets/Logo.png';
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { motion, AnimatePresence } from 'framer-motion';
import Theme from '../ui/ThemeToggle';
import { ping } from 'ldrs';
import './Navbar.css';

const Navbar = ({ navItems, buttonText, buttonPath, theme, toggleTheme, isMainNavbar, isDashboard }) => {
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  ping.register();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = async () => {
    setLoading(true);
    if (buttonText === "Logout") {
      try {
        const { signOut } = await import("firebase/auth");
        const { auth } = await import("../../services/firebase");
        await signOut(auth);
      } catch (err) {
        console.error("Error signing out:", err);
      }
    }
    setTimeout(() => {
      navigate(buttonPath);
      setLoading(false);
    }, 1000);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavItemClick = (path) => {
    setIsOpen(false);
    if (isMainNavbar) {
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  return (
    <>
      {loading && (
        <div
          className="loader-wrapper"
          style={{
            background: 'rgba(12, 13, 15, 0.45)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <l-ping size="90" speed="2" color="grey"></l-ping>
        </div>
      )}

      <header className="sticky top-3 md:top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
        <nav className={`premium-nav ${scrolled ? 'is-scrolled' : ''} mx-auto flex h-16 md:h-[4.5rem] w-full items-center justify-between px-4 sm:px-5 md:px-6 ${isDashboard ? 'max-w-full' : 'max-w-6xl'}`}>
          {/* Logo — height now fits inside the bar (was h-28 in an
              h-20 pill, overflowing top and bottom). */}
          <div className="flex shrink-0 items-center">
            <img src={logo} alt="Zeeshan" className="h-16 md:h-[4.5rem] w-auto max-w-none object-contain dark:invert" />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-7 lg:gap-8 m-0 p-0">
            {navItems.map((item, index) => (
              <li key={index} className="list-none">
                {isMainNavbar ? (
                  <a
                    href={item.ref}
                    className="premium-nav-link"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    to={item.path}
                    className="premium-nav-link"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Action Button for Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <Theme theme={theme} toggleTheme={toggleTheme} />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleClick}
              className="premium-btn premium-btn-primary min-h-[2.5rem] px-5"
            >
              {buttonText}
            </motion.button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center gap-2.5">
            <Theme theme={theme} toggleTheme={toggleTheme} />
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="premium-icon-btn"
            >
              {isOpen ? <AiOutlineClose size={18} /> : <AiOutlineMenu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu with Framer Motion */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="premium-mobile-panel absolute left-4 right-4 top-[4.75rem] z-40 flex flex-col p-3 sm:left-6 sm:right-6 md:hidden"
            >
              <ul className="flex flex-col gap-1 p-0 m-0">
                {navItems.map((item, index) => (
                  <li key={index} className="list-none">
                    {isMainNavbar ? (
                      <a
                        href={item.ref}
                        onClick={() => setIsOpen(false)}
                        className="premium-mobile-link"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className="premium-mobile-link"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-2 border-t border-black/5 pt-3 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    handleClick();
                  }}
                  className="premium-btn premium-btn-primary w-full"
                >
                  {buttonText}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
