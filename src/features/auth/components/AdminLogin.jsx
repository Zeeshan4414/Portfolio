// Phase 3.5 v21 — premium + stylish admin login.
// Auth logic identical: signInWithEmailAndPassword, success ->
// /Admin/Dashboard/Home, failure shows the same message (now an
// inline error instead of alert()). Split layout: accent brand
// panel with the generated Z logo (desktop), glass form card.
import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../services/firebase';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaSignInAlt, FaExclamationCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import Wordmark from '../../../components/ui/Wordmark.jsx';
import ThemeToggle from '../../../components/ui/ThemeToggle.jsx';
import useAdminTheme from '../../dashboard/components/useAdminTheme.js';
import '../../dashboard/components/Admin.css';

const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { theme, toggleTheme } = useAdminTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log(userCredential);
        navigate('/Admin/Dashboard/Home');
      })
      .catch((error) => {
        console.log(error);
        setError("Incorrect! Please Enter Correct Email and Password.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="admin-login">
      {/* Brand panel (desktop) */}
      <div className="admin-login-brand">
        <div className="relative z-10">
          <Wordmark size="lg" tone="dark" />
        </div>
        <div className="relative z-10 max-w-md">
          <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/70">
            Admin — Portfolio Panel
          </p>
          <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-[-0.02em]">
            Welcome back,
            <br />
            Zeeshan.
          </h1>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/75">
            Manage your header, about info, projects, skills and
            experience from one premium panel.
          </p>
          <div className="mt-8 h-[3px] w-14 rounded-full bg-white/80" aria-hidden="true" />
        </div>
        <p className="relative z-10 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-white/55">
          Punjab, Pakistan
        </p>
      </div>

      {/* Form side */}
      <div className="admin-login-form-side relative">
        <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="admin-login-card glass-card"
        >
          <div className="mb-8 flex flex-col items-start gap-5">
            <div className="lg:hidden">
              <Wordmark />
            </div>
            <div>
              <p className="admin-eyebrow">
                <span className="admin-eyebrow-num">01</span> — Sign In
              </p>
              <h2 className="admin-title mt-2">Admin Access</h2>
              <p className="admin-subtitle">
                Enter your admin credentials to continue
              </p>
              <div className="admin-title-rule" aria-hidden="true" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="admin-email" className="admin-label">
                <FaEnvelope size={12} />
                <span>Email Address</span>
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="admin-input"
                placeholder="name@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="admin-password" className="admin-label">
                <FaLock size={12} />
                <span>Password</span>
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="admin-input"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="admin-error" role="alert">
                <FaExclamationCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="pt-1">
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                disabled={loading}
                type="submit"
                className="admin-btn-primary w-full"
              >
                <span>{loading ? "Verifying..." : "Sign In"}</span>
                <FaSignInAlt size={14} className={loading ? "animate-pulse" : ""} />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
