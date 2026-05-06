import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 1.8;
      });
    }, 36);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => setLoading(false), 300);
      return () => clearTimeout(t);
    }
  }, [progress]);

  const pct = Math.min(Math.round(progress), 100);

  return (
    <AnimatePresence>
      {loading && (
        <>
          {/* Top panel */}
          <motion.div
            key="top"
            initial={{ y: 0 }}
            exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
            className="fixed top-0 left-0 right-0 h-1/2 z-[9998] bg-secondary"
          />
          {/* Bottom panel */}
          <motion.div
            key="bottom"
            initial={{ y: 0 }}
            exit={{ y: "100%", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
            className="fixed bottom-0 left-0 right-0 h-1/2 z-[9998] bg-secondary"
          />

          {/* Content layer */}
          <motion.div
            key="content"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center pointer-events-none overflow-hidden"
          >
            {/* Dot grid */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "28px 28px" }}
            />

            {/* Ambient glow */}
            <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative flex flex-col items-center gap-8 px-6">

              {/* Brand text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-[0.3em] uppercase">
                  Apexora
                </h1>
                <p className="text-[11px] text-white/30 font-bold uppercase tracking-[0.45em] mt-2">
                  Medical Billing
                </p>
              </motion.div>

              {/* ECG line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="w-[320px] md:w-[420px]"
              >
                <svg
                  viewBox="0 0 420 60"
                  className="w-full"
                  preserveAspectRatio="none"
                >
                  {/* Base flat line */}
                  <line x1="0" y1="30" x2="420" y2="30" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                  {/* ECG waveform — draws itself on loop */}
                  <motion.path
                    d="M0,30 L60,30 L75,30 L85,8 L95,52 L105,8 L115,30 L130,30 L210,30 L225,30 L235,8 L245,52 L255,8 L265,30 L280,30 L360,30 L375,30 L385,8 L395,52 L405,8 L415,30 L420,30"
                    fill="none"
                    stroke="var(--color-primary, #E63946)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.9 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: { duration: 1.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.4 },
                      opacity: { duration: 0.3 },
                    }}
                  />

                  {/* Moving dot along the line */}
                  <motion.circle
                    r="3.5"
                    fill="white"
                    filter="drop-shadow(0 0 6px rgba(230,57,70,0.9))"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    style={{
                      offsetPath: "path('M0,30 L60,30 L75,30 L85,8 L95,52 L105,8 L115,30 L130,30 L210,30 L225,30 L235,8 L245,52 L255,8 L265,30 L280,30 L360,30 L375,30 L385,8 L395,52 L405,8 L415,30 L420,30')",
                    }}
                    transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.4 }}
                  />
                </svg>
              </motion.div>

              {/* Progress row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col items-center gap-3 w-[200px]"
              >
                {/* Thin progress bar */}
                <div className="w-full h-[2px] bg-white/8 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary via-primary to-accent rounded-full"
                    style={{ width: `${pct}%`, transition: "width 0.08s linear" }}
                  />
                </div>

                {/* Percentage */}
                <span className="text-xs font-bold text-white/30 tabular-nums tracking-widest">
                  {String(pct).padStart(3, "0")}
                </span>
              </motion.div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
