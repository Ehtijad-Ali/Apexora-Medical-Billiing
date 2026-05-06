import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Check, X, ArrowRight, Calculator, TrendingUp } from "lucide-react";

const inHouseItems = [
  "Higher staffing & benefit costs",
  "Continuous training burden",
  "Slower follow-up on denials",
  "Inconsistent collection rates",
  "Software & hardware overhead",
  "Vulnerability to staff turnover",
];

const apexoraItems = [
  "Expert certified coders on demand",
  "Faster reimbursements guaranteed",
  "Aggressive denial rate reduction",
  "Scalable nationwide support",
  "Real-time reporting & analytics",
  "Significantly lower overhead costs",
];

const bottomStats = [
  { value: "5%", label: "Average overhead vs 12% in-house" },
  { value: "40%", label: "Reduction in denial rates" },
  { value: "30d", label: "Faster average reimbursement" },
  { value: "99.9%", label: "Clean claim submission rate" },
];

export default function Comparison() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [revenue, setRevenue] = useState(100000);

  const inHouseCost = revenue * 0.12;
  const apexoraCost = revenue * 0.07;
  const savings = inHouseCost - apexoraCost;

  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-16"
        >
          <span className="section-eyebrow">Comparison</span>
          <h2 className="section-title mt-3 mb-5">In-House vs. Professional Billing</h2>
          <p className="section-subtitle">
            See why outsourcing to Apexora is the smarter, more profitable choice for your practice.
          </p>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8 relative">

          {/* VS badge */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:flex">
            <div className="w-12 h-12 rounded-full bg-white border-2 border-border shadow-lg flex items-center justify-center">
              <span className="text-xs font-extrabold text-muted">VS</span>
            </div>
          </div>

          {/* In-House card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border border-border rounded-3xl p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-secondary/8 rounded-xl flex items-center justify-center">
                <X size={18} className="text-secondary/40" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-secondary">In-House Billing</h3>
                <p className="text-xs text-muted">Traditional approach</p>
              </div>
            </div>

            <ul className="space-y-4">
              {inHouseItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                    <X size={12} className="text-red-400" />
                  </div>
                  <span className="text-sm text-muted group-hover:text-secondary transition-colors">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted font-medium">Avg. overhead cost</span>
              <span className="text-lg font-extrabold text-secondary">~12% of revenue</span>
            </div>
          </motion.div>

          {/* Apexora card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-secondary border border-secondary rounded-3xl p-8 shadow-2xl shadow-secondary/20 relative overflow-hidden"
          >
            {/* Glow */}
            <motion.div
              animate={{ opacity: [0.08, 0.18, 0.08] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-0 right-0 w-72 h-72 bg-primary/30 blur-[100px] pointer-events-none"
            />

            <div className="flex items-center gap-3 mb-8 relative z-10">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                <Check size={18} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Apexora Medical Billing</h3>
                <p className="text-xs text-white/50">Recommended approach</p>
              </div>
              <div className="ml-auto px-3 py-1 bg-accent/20 border border-accent/30 rounded-full">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Best Value</span>
              </div>
            </div>

            <ul className="space-y-4 relative z-10">
              {apexoraItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-accent" />
                  </div>
                  <span className="text-sm text-white/75 group-hover:text-white transition-colors font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10 relative z-10 flex items-center justify-between">
              <span className="text-xs text-white/40 font-medium">Avg. overhead cost</span>
              <span className="text-lg font-extrabold text-accent">~5–7% of revenue</span>
            </div>

            <div className="mt-6 relative z-10">
              <button
                onClick={() => setShowCalculator(true)}
                className="btn-dark w-full justify-center"
              >
                <Calculator size={16} />
                Calculate Your Savings
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {bottomStats.map((stat, i) => (
            <div key={i} className="bg-white border border-border rounded-2xl p-5 text-center shadow-sm">
              <div className="text-2xl font-extrabold text-primary mb-1">{stat.value}</div>
              <div className="text-xs text-muted leading-snug">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Savings Calculator Modal ─────────────────────── */}
      <AnimatePresence>
        {showCalculator && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCalculator(false)}
              className="absolute inset-0 bg-secondary/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8"
            >
              <button
                onClick={() => setShowCalculator(false)}
                className="absolute top-5 right-5 p-2 bg-surface rounded-full border border-border hover:bg-border/50 transition-colors"
              >
                <X size={16} className="text-muted" />
              </button>

              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Calculator size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-secondary">Savings Calculator</h4>
                  <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Estimate your annual ROI</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-bold text-secondary">Monthly Revenue</label>
                    <div className="relative w-36">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted font-bold text-sm">$</div>
                      <input
                        type="number"
                        value={revenue}
                        onChange={(e) => setRevenue(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full pl-7 pr-3 py-2 bg-surface border border-border rounded-xl font-bold text-secondary text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    step="10000"
                    value={revenue}
                    onChange={(e) => setRevenue(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-surface rounded-2xl border border-border">
                    <div className="text-[10px] text-muted font-bold uppercase mb-1">In-House Cost</div>
                    <div className="text-lg font-bold text-secondary">${(inHouseCost * 12).toLocaleString()}</div>
                    <div className="text-[10px] text-muted mt-0.5">per year</div>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-2xl border border-primary/15">
                    <div className="text-[10px] text-primary font-bold uppercase mb-1">Apexora Cost</div>
                    <div className="text-lg font-bold text-primary">${(apexoraCost * 12).toLocaleString()}</div>
                    <div className="text-[10px] text-primary/60 mt-0.5">per year</div>
                  </div>
                </div>

                <div className="p-5 bg-secondary text-white rounded-2xl shadow-lg shadow-secondary/20 flex justify-between items-center">
                  <div>
                    <div className="text-[10px] text-white/40 font-bold uppercase mb-1">Annual Savings</div>
                    <div className="text-2xl font-extrabold text-accent">${(savings * 12).toLocaleString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-white/40 uppercase font-bold mb-1">Practice Health</div>
                    <div className="text-xl font-extrabold text-white">
                      {revenue > 500000 ? "94" : revenue > 100000 ? "82" : "76"}
                      <span className="text-white/40 text-sm font-bold">/100</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-surface rounded-xl border border-border">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm shrink-0 border border-border">
                    <TrendingUp size={15} />
                  </div>
                  <p className="text-[11px] text-muted leading-relaxed">
                    Our experts typically increase collection rates by{" "}
                    <strong className="text-secondary">15–20%</strong> through aggressive denial management and optimized claim workflows.
                  </p>
                </div>

                <Link
                  to="/contact"
                  onClick={() => setShowCalculator(false)}
                  className="btn-primary w-full justify-center"
                >
                  Get Full Analysis
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
