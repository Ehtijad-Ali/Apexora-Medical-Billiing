import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronRight, Home } from "lucide-react";

interface Stat {
  value: string;
  label: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  backgroundImage: string;
  stats?: Stat[];
  ctaLabel?: string;
  ctaHref?: string;
  badge?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  backgroundImage,
  stats,
  ctaLabel,
  ctaHref,
  badge,
}: PageHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[72vh] w-full overflow-hidden flex items-center pt-20"
    >
      {/* ── Parallax background image ─────────────────── */}
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[130%]">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* ── Overlay layers ────────────────────────────── */}
      {/* Main dark gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-secondary/90 via-secondary/75 to-secondary/40" />
      {/* Bottom-left depth */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
      {/* Dot grid */}
      <div
        className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      {/* Accent orb */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] z-10 pointer-events-none"
      />
      {/* Right teal accent */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-accent/5 to-transparent z-10 pointer-events-none" />

      {/* ── Content ───────────────────────────────────── */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 max-w-7xl mx-auto px-6 py-16 w-full"
      >
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 text-white/50 text-xs font-semibold mb-6"
        >
          <Home size={12} />
          <span>Home</span>
          <ChevronRight size={12} />
          <span className="text-white/80">{eyebrow || title}</span>
        </motion.div>

        {/* Eyebrow */}
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold uppercase tracking-[0.18em] mb-5"
          >
            {badge && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
            )}
            {eyebrow}
          </motion.div>
        )}

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-5 max-w-3xl"
        >
          {title}
          {highlight && (
            <>
              {" "}
              <span className="text-primary">{highlight}</span>
            </>
          )}
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="w-16 h-0.5 bg-primary rounded-full mb-5 origin-left"
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="text-lg text-white/65 leading-relaxed max-w-xl mb-9"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Stats row */}
        {stats && stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="flex flex-wrap gap-3 mb-9"
          >
            {stats.map((s, i) => (
              <div
                key={i}
                className="px-5 py-3 bg-white/8 border border-white/15 rounded-2xl backdrop-blur-sm flex items-center gap-3"
              >
                <span className="text-xl font-extrabold text-white">{s.value}</span>
                <span className="text-xs text-white/50 font-semibold leading-tight max-w-[60px]">{s.label}</span>
              </div>
            ))}
          </motion.div>
        )}

        {/* CTA */}
        {ctaLabel && ctaHref && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.6 }}
          >
            <a href={ctaHref} className="btn-primary">
              {ctaLabel}
              <ChevronRight size={16} />
            </a>
          </motion.div>
        )}
      </motion.div>

      {/* ── Bottom white fade ─────────────────────────── */}
      <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-white via-white/60 to-transparent z-20 pointer-events-none" />
    </div>
  );
}
