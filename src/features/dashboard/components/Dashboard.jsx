// Phase 3.5 v21 — premium + stylish admin shell.
// Presentation only: routes, nav paths, logout (signOut -> "/")
// and mobile drawer behaviour are identical to before. Restyle:
// glass sidebar/topbar on the site tokens, generated Z logo +
// wordmark (old Logo.png retired), editorial numbered nav with
// accent active state, theme toggle (same persistence as site).
import { useState } from 'react';
import { Route, Routes, Link, useLocation, useNavigate } from 'react-router-dom';
import Home from '../pages/Home';
import Personal from '../pages/Personal';
import Projects from '../pages/Projects';
import Services from '../pages/Services';
import Experience from '../pages/Experience';
import Skills from '../pages/Skills';
import Wordmark from '../../../components/ui/Wordmark.jsx';
import ThemeToggle from '../../../components/ui/ThemeToggle.jsx';
import useAdminTheme from './useAdminTheme.js';
import './Admin.css';
import { FaHome, FaUser, FaFolderOpen, FaLaptopCode, FaSignOutAlt, FaBars, FaTimes, FaBriefcase, FaTools } from 'react-icons/fa';
import { useAuth } from '../../auth/auth-context.js';
import { motion, AnimatePresence } from 'framer-motion';

const DashBoard = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useAdminTheme();

  const navItems = [
    { name: 'Home', path: 'Home', icon: <FaHome size={17} /> },
    { name: 'Personal Info', path: 'personalInfo', icon: <FaUser size={17} /> },
    { name: 'Projects', path: 'projects', icon: <FaFolderOpen size={17} /> },
    { name: 'Services', path: 'services', icon: <FaLaptopCode size={17} /> },
    { name: 'Experience', path: 'experience', icon: <FaBriefcase size={17} /> },
    { name: 'Skills', path: 'skills', icon: <FaTools size={17} /> },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error("Sign out error:", err);
    }
  };

  const getBreadcrumb = () => {
    const path = location.pathname.split('/').pop();
    if (path === 'personalInfo') return 'Personal Info';
    if (path === 'services' || path === 'skill') return 'Services';
    return path || 'Home';
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col justify-between gap-10">
      <div className="flex flex-col gap-9">
        <div className="flex flex-col gap-3 px-1 pt-1">
          <Wordmark />
          <p className="admin-eyebrow">
            <span className="admin-eyebrow-num">Admin</span> — Portfolio Panel
          </p>
        </div>

        <nav className="flex flex-col gap-1.5" aria-label="Dashboard">
          {navItems.map((item, index) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link
                key={index}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`admin-nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.icon}
                <span>{item.name}</span>
                <span className="admin-nav-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-3">
        <div className="h-px bg-[var(--border-hairline)]" aria-hidden="true" />
        <button onClick={handleLogout} className="admin-signout">
          <FaSignOutAlt size={17} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar hidden md:flex flex-col p-6">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="admin-sidebar fixed top-0 left-0 bottom-0 z-50 md:hidden flex flex-col p-6"
              style={{ background: 'var(--surface-overlay)' }}
            >
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="admin-icon-btn absolute top-4 right-4"
              >
                <FaTimes size={16} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col overflow-y-auto min-w-0">
        <header className="admin-topbar sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="admin-icon-btn md:hidden"
            >
              <FaBars size={16} />
            </button>
            <div className="admin-eyebrow truncate">
              Admin <span aria-hidden="true">/</span>{' '}
              <span className="admin-eyebrow-num">{getBreadcrumb()}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <div className="admin-avatar" aria-hidden="true">ZA</div>
          </div>
        </header>

        <section className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-6 md:p-10">
          <Routes>
            <Route path='Home' element={<Home />} />
            <Route path='personalInfo' element={<Personal />} />
            <Route path='projects' element={<Projects />} />
            <Route path='services' element={<Services />} />
            {/* Legacy alias: Services used to live at /skill */}
            <Route path='skill' element={<Services />} />
            <Route path='experience' element={<Experience />} />
            <Route path='skills' element={<Skills />} />
          </Routes>
        </section>
      </main>
    </div>
  );
};

export default DashBoard;
