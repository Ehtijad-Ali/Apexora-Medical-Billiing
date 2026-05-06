import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, BarChart, UserCheck, AlertTriangle,
  Layers, Map, Eye, LayoutDashboard, CheckCircle2, ArrowUpRight,
} from "lucide-react";

const sparkBars = [30, 55, 40, 70, 50, 85, 60];

export default function Features() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Advanced Features</span>
            <h2 className="section-title mt-3 mb-4">Built for Performance & Scale</h2>
            <p className="section-subtitle">
              Experience the Apexora difference — cutting-edge tools and dedicated support built for modern healthcare practices.
            </p>
          </div>
          <Link to="/contact" className="btn-primary shrink-0 self-start lg:self-auto">
            Get Started <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto lg:auto-rows-[200px]">

          {/* 1 — HIPAA (wide dark) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-2 bg-secondary rounded-2xl p-7 border border-white/5 shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-[80px] pointer-events-none" />
            <div className="flex items-start justify-between relative z-10">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={22} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-accent/20 text-accent border border-accent/25 rounded-full">
                Enterprise Grade
              </span>
            </div>
            <div className="relative z-10">
              <h3 className="font-bold text-base text-white mb-1.5">HIPAA-Compliant Security</h3>
              <p className="text-sm text-white/55 leading-relaxed mb-4">
                Enterprise-grade encryption and security protocols to protect every patient record.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] text-white/50 font-semibold">100% Compliant</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-accent" />
                  <span className="text-[10px] text-white/50 font-semibold">SOC 2 Aligned</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2 — Real-Time Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <BarChart size={20} />
              </div>
              <span className="text-[9px] font-bold text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">↑ Live</span>
            </div>
            {/* Mini sparkline */}
            <div className="flex items-end gap-1 h-10 mb-3">
              {sparkBars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.06, duration: 0.4, ease: "easeOut" }}
                  className="flex-1 rounded-sm bg-accent/30 group-hover:bg-accent/60 transition-colors duration-300"
                />
              ))}
            </div>
            <div>
              <h3 className="font-bold text-sm text-secondary mb-1">Real-Time Analytics</h3>
              <p className="text-xs text-muted leading-relaxed">Live dashboards tracking revenue performance at a glance.</p>
            </div>
          </motion.div>

          {/* 3 — Dedicated Account Mgmt (tall) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="lg:row-span-2 bg-surface border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-5">
                <UserCheck size={20} />
              </div>
              <h3 className="font-bold text-sm text-secondary mb-2">Dedicated Account Management</h3>
              <p className="text-xs text-muted leading-relaxed">Your own personal expert available around the clock for any billing needs.</p>
            </div>
            {/* Response stat */}
            <div className="space-y-3 mt-4">
              <div className="p-3 bg-white rounded-xl border border-border">
                <div className="text-[9px] text-muted uppercase tracking-wider mb-1">Avg. Response Time</div>
                <div className="text-lg font-extrabold text-secondary">{"< 2hrs"}</div>
                <div className="text-[9px] text-green-600 font-semibold mt-0.5">24 / 7 availability</div>
              </div>
              <div className="flex gap-2">
                {["Billing", "Coding", "A/R"].map((tag) => (
                  <span key={tag} className="text-[9px] font-bold px-2 py-1 bg-primary/8 text-primary rounded-full border border-primary/15">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4 — Denial Prevention */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.14, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-4">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-secondary mb-1.5">Denial Prevention</h3>
              <p className="text-xs text-muted leading-relaxed mb-3">Proactive workflows to catch errors before claim submission.</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "98%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
                <span className="text-[10px] font-extrabold text-primary shrink-0">98%</span>
              </div>
              <div className="text-[9px] text-muted mt-1">Clean claim rate</div>
            </div>
          </motion.div>

          {/* 5 — Multi-Specialty (wide) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.18, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-2 bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <Layers size={20} />
              </div>
              <span className="text-2xl font-extrabold text-secondary">75<span className="text-accent text-base">+</span></span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-secondary mb-1.5">Multi-Specialty Expertise</h3>
              <p className="text-xs text-muted leading-relaxed mb-3">Certified coders for over 75 medical specialties nationwide.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Cardiology", "Radiology", "Orthopedics", "Pediatrics", "OB/GYN", "+ 70 more"].map((s) => (
                  <span key={s} className="text-[9px] font-semibold px-2 py-0.5 bg-accent/8 text-accent rounded-full border border-accent/15">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 6 — Nationwide Support (dark) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.22, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="bg-secondary rounded-2xl p-6 border border-white/5 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[60px] pointer-events-none" />
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300 mb-4 relative z-10">
              <Map size={20} />
            </div>
            <div className="relative z-10">
              <div className="text-2xl font-extrabold text-white mb-1">10 <span className="text-accent text-sm font-bold">States</span></div>
              <h3 className="font-bold text-sm text-white mb-1">Nationwide Support</h3>
              <p className="text-xs text-white/50 leading-relaxed">Local expertise across the country and growing.</p>
            </div>
          </motion.div>

          {/* 7 — 24/7 Monitoring */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.26, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Eye size={20} />
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-green-50 rounded-full border border-green-100">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[9px] font-bold text-green-700">Active Now</span>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-sm text-secondary mb-1">24/7 Monitoring</h3>
              <p className="text-xs text-muted leading-relaxed">Continuous claim tracking and real-time status updates.</p>
            </div>
          </motion.div>

          {/* 8 — Custom Dashboards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300 mb-4">
              <LayoutDashboard size={20} />
            </div>
            {/* Mini dashboard preview */}
            <div className="flex-1 mb-3 bg-surface rounded-xl border border-border p-2 grid grid-cols-2 gap-1.5">
              {[["Revenue", "$142k"], ["Claims", "1,284"], ["Rate", "99.9%"], ["States", "10"]].map(([l, v]) => (
                <div key={l} className="bg-white rounded-lg p-1.5">
                  <div className="text-[8px] text-muted">{l}</div>
                  <div className="text-[10px] font-extrabold text-secondary">{v}</div>
                </div>
              ))}
            </div>
            <div>
              <h3 className="font-bold text-sm text-secondary mb-1">Custom Dashboards</h3>
              <p className="text-xs text-muted leading-relaxed">Tailored reporting for your specific practice needs.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
