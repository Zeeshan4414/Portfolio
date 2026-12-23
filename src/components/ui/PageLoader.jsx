import { motion, useReducedMotion } from 'framer-motion';

export default function PageLoader() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="grid min-h-screen place-items-center bg-[var(--bg,#0b1020)] px-6" role="status" aria-live="polite" aria-label="Loading">
      <motion.div className="flex flex-col items-center gap-5 text-center" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}>
        <div className="relative h-20 w-20">
          <motion.span aria-hidden="true" className="absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, transparent 0 65%, var(--accent,#6366f1) 85%, #22d3ee 100%)', WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))', mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))' }} animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }} transition={reduceMotion ? { duration: 0 } : { duration: 1.1, ease: 'linear', repeat: Infinity }} />
          <motion.span aria-hidden="true" className="absolute inset-3 grid place-items-center rounded-full bg-white/5 text-lg font-bold tracking-tight backdrop-blur" animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.06, 1] }} transition={reduceMotion ? { duration: 0 } : { duration: 1.6, ease: 'easeInOut', repeat: Infinity }}>ZA</motion.span>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium tracking-wide opacity-80">Loading</p>
          <div className="flex justify-center gap-1.5" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-[var(--accent,#6366f1)]" animate={reduceMotion ? { opacity: 0.7 } : { opacity: [0.25, 1, 0.25], y: [0, -3, 0] }} transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
