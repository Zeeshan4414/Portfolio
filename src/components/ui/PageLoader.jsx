import { motion, useReducedMotion } from 'framer-motion';

const WORDMARK = 'ZEESHAN AHMAD';
const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

export default function PageLoader() {
  const reduce = useReducedMotion();
  const path = (delay) => ({
    initial: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: reduce ? 0 : 0.9, delay: reduce ? 0 : delay, ease: [0.65, 0, 0.35, 1] },
  });
  return (
    <motion.div className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#070a14] px-6 text-white" role="status" aria-live="polite" aria-label="Loading Zeeshan Ahmad portfolio" initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: reduce ? 1 : 0.985 }} transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}>
      <motion.div aria-hidden="true" className="pointer-events-none absolute h-[34rem] w-[34rem] rounded-full bg-indigo-500/20 blur-3xl" initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : 1 }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute h-72 w-72 translate-x-40 translate-y-24 rounded-full bg-cyan-400/10 blur-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : 1.2 }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: grain }} />
      <div className="relative flex flex-col items-center text-center">
        <svg viewBox="0 0 165 100" className="h-24 w-auto sm:h-28" fill="none" aria-hidden="true">
          <defs><linearGradient id="za-loader" x1="0" y1="0" x2="165" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#818cf8" /><stop offset="0.55" stopColor="#6366f1" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
          <motion.path d="M18 18 H78 L18 82 H78" stroke="url(#za-loader)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" {...path(0)} />
          <motion.path d="M92 82 L118 18 L144 82" stroke="url(#za-loader)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" {...path(0.18)} />
          <motion.path d="M104 58 H132" stroke="url(#za-loader)" strokeWidth="7" strokeLinecap="round" {...path(0.42)} />
        </svg>
        <div className="relative mt-7 overflow-hidden px-1 py-1">
          <p className="flex justify-center text-xl font-bold tracking-[0.32em] sm:text-2xl" aria-hidden="true">
            {WORDMARK.split('').map((letter, i) => (
              <motion.span key={i} className={letter === ' ' ? 'w-4 bg-none' : 'bg-gradient-to-r from-indigo-300 via-white to-cyan-300 bg-clip-text text-transparent'} initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 0.25 + i * 0.045, ease: [0.22, 1, 0.36, 1] }}>{letter === ' ' ? '\u00A0' : letter}</motion.span>
            ))}
          </p>
          {!reduce && <motion.span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" initial={{ x: '-160%', opacity: 0 }} animate={{ x: '340%', opacity: [0, 1, 0] }} transition={{ duration: 1.1, delay: 0.55, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.9 }} />}
        </div>
        <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.42em] text-white/45">Portfolio</p>
        <div className="mt-8 h-px w-56 overflow-hidden bg-white/10 sm:w-64" aria-hidden="true">
          <motion.div className="h-full origin-left bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300" initial={{ scaleX: reduce ? 1 : 0, opacity: 1 }} animate={reduce ? { scaleX: 1 } : { scaleX: [0, 0.62, 0.86] }} transition={reduce ? { duration: 0 } : { duration: 1.4, ease: [0.65, 0, 0.35, 1], repeat: Infinity, repeatType: 'mirror' }} />
        </div>
      </div>
    </motion.div>
  );
}
