import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ChevronRight, Shield, Globe, Headset, Activity, FileText, TrendingUp, CheckCircle2 } from "lucide-react";

const bars = [40, 70, 45, 90, 65, 80, 55];
const days = ["M", "T", "W", "T", "F", "S", "S"];

const claimStatuses = [
  { label: "Approved", count: 1089, color: "bg-green-500", pct: 85 },
  { label: "Pending",  count: 142,  color: "bg-yellow-400", pct: 11 },
  { label: "Denied",   count: 53,   color: "bg-primary",    pct: 4  },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">

      {/* ── Background ─────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface via-white to-white" />
      {/* Right panel tint */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/[0.04] to-transparent" />
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      {/* Ambient orb */}
      <motion.div
        animate={{ y: [0, -24, 0], opacity: [0.2, 0.38, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-6 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center relative z-10 py-12">

        {/* ── Left — Copy ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Live badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-bold mb-7 uppercase tracking-wider"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            99.9% Claim Acceptance Rate
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
            className="text-5xl lg:text-[4.25rem] font-bold text-secondary leading-[1.1] tracking-tight mb-5"
          >
            Maximize Revenue. <br />
            <span className="text-primary">Minimize Admin.</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-xl font-semibold text-secondary/60 mb-5"
          >
            Medical Billing, Simplified.
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-16 h-0.5 bg-primary rounded-full mb-6 origin-left"
          />

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-base text-muted max-w-lg mb-9 leading-relaxed"
          >
            At <span className="text-secondary font-bold">Apexora Medical Billing</span>, we deliver customized, reliable, and efficient billing services to healthcare providers. Our full-service solutions streamline operations, ensure compliance, and accelerate cash flow.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <Link to="/contact" className="btn-primary">
              Book Free Consultation
              <ChevronRight size={16} />
            </Link>
            <Link to="/services" className="btn-secondary">
              Explore Services
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="flex flex-wrap gap-3"
          >
            {[
              { icon: <Shield size={13} />, text: "HIPAA Compliant" },
              { icon: <Globe size={13} />, text: "10 States" },
              { icon: <Headset size={13} />, text: "Certified Experts" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-border rounded-full shadow-sm text-xs font-semibold text-secondary"
              >
                <span className="text-accent">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right — Dashboard ───────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Main dashboard card */}
          <div className="relative z-20 bg-white rounded-3xl shadow-2xl shadow-secondary/10 border border-border overflow-hidden">
            {/* Top accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />

            <div className="p-6">
              {/* Window chrome */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Revenue Dashboard · Live
                </div>
              </div>

              {/* Stat tiles */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: "Total Revenue", value: "$142,500", sub: "+12.5%", subColor: "text-green-600", icon: <TrendingUp size={13} className="text-green-500" /> },
                  { label: "Claims", value: "1,284", sub: "Processed", subColor: "text-muted", icon: <Activity size={13} className="text-accent" /> },
                  { label: "Acceptance", value: "99.9%", sub: "Rate", subColor: "text-muted", icon: <CheckCircle2 size={13} className="text-primary" /> },
                ].map((tile, i) => (
                  <div key={i} className="p-3 bg-surface rounded-xl border border-border/60">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[9px] text-muted font-semibold uppercase tracking-wide">{tile.label}</span>
                      {tile.icon}
                    </div>
                    <div className="text-base font-extrabold text-secondary">{tile.value}</div>
                    <div className={`text-[9px] font-bold mt-0.5 ${tile.subColor}`}>{tile.sub}</div>
                  </div>
                ))}
              </div>

              {/* Bar chart */}
              <div className="bg-surface rounded-xl border border-border/60 p-4 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Weekly Revenue</span>
                  <span className="text-[9px] text-accent font-bold">↑ 8.2% vs last week</span>
                </div>
                <div className="h-20 flex items-end justify-between gap-1.5">
                  {bars.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.9 + i * 0.08, duration: 0.55, ease: "easeOut" }}
                        className="w-full rounded-t-md relative overflow-hidden"
                        style={{ background: `linear-gradient(to top, hsl(${350 - i * 6}, 80%, ${42 + i * 3}%), hsl(${350 - i * 6}, 70%, 60%))` }}
                      />
                      <span className="text-[8px] text-muted font-medium">{days[i]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Claim status row */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Claim Status Breakdown</span>
                {claimStatuses.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-[10px] text-muted w-14 shrink-0">{s.label}</span>
                    <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.pct}%` }}
                        transition={{ delay: 1.4 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                        className={`h-full rounded-full ${s.color}`}
                      />
                    </div>
                    <span className="text-[9px] font-bold text-secondary w-8 text-right">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating card — top left */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -left-8 z-30 bg-white p-3.5 rounded-2xl shadow-xl border border-border flex items-center gap-3"
          >
            <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
              <FileText size={16} />
            </div>
            <div>
              <div className="text-[9px] text-muted font-bold uppercase tracking-wide">New Claim</div>
              <div className="text-xs font-bold text-secondary">Accepted Instantly</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-1" />
          </motion.div>

          {/* Floating card — bottom right */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -bottom-5 -right-5 z-30 bg-secondary p-3.5 rounded-2xl shadow-2xl shadow-secondary/25 flex items-center gap-3"
          >
            <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
              <Shield size={16} className="text-primary" />
            </div>
            <div>
              <div className="text-[9px] text-white/45 font-bold uppercase tracking-wide">Security</div>
              <div className="text-xs font-bold text-white">HIPAA Certified</div>
            </div>
          </motion.div>

          {/* Decorative rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[118%] h-[118%] border border-border rounded-full -z-10 opacity-35" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[136%] h-[136%] border border-border rounded-full -z-10 opacity-18" />
        </motion.div>

      </div>
    </section>
  );
}
