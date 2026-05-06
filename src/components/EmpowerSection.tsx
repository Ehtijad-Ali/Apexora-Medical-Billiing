import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  Plus, Minus, ShieldCheck, Zap, TrendingUp, DollarSign,
  Users, Award, Clock,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Precision Billing & Compliance",
    content:
      "Our operations model is designed to ensure the highest standards in revenue cycle management. We thoroughly audit, code, and process claims with a strong focus on clean claim rates, denial management, and provider feedback.",
    stat: "99.9%", statLabel: "claim accuracy",
  },
  {
    icon: Zap,
    title: "AI-Powered Workflow Innovation",
    content:
      "We foster a culture of continuous improvement, leveraging the latest healthcare technologies and AI-driven tools to stay ahead of industry shifts. Our team finds creative solutions to complex billing challenges for modern, efficient workflows.",
    stat: "AI-Driven", statLabel: "workflows",
  },
  {
    icon: TrendingUp,
    title: "Rapid Reimbursement & Efficiency",
    content:
      "Time is of the essence in medical billing. Our streamlined processes reduce turnaround times for claim submission and follow-up, ensuring faster reimbursements and improved cash flow for your healthcare facility.",
    stat: "< 48hrs", statLabel: "avg. turnaround",
  },
  {
    icon: DollarSign,
    title: "Maximum Revenue Capture",
    content:
      "By minimizing denials and optimizing the entire revenue cycle, we help you capture every dollar earned. Our expert analysis identifies missed revenue opportunities and implements strategies to significantly increase your bottom line.",
    stat: "↑ 20%", statLabel: "avg. revenue lift",
  },
  {
    icon: Users,
    title: "Patient-Centric Billing Support",
    content:
      "We provide tailored patient billing support that improves clarity and trust. Our team handles patient inquiries with empathy and professionalism, ensuring a positive experience while maintaining high collection rates.",
    stat: "24/7", statLabel: "patient support",
  },
];


export default function EmpowerSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Section header ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-6"
        >
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title mt-3 mb-5">
            The Pillars of Our RCM Excellence
          </h2>
          <p className="section-subtitle">
            Empowering healthcare providers with tailored RCM solutions — we streamline your billing operations, maximize collections, and eliminate administrative burden so you can focus entirely on delivering exceptional patient care.
          </p>
        </motion.div>


        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-20">

          {/* ── Left — Accordion ─────────────────────────────── */}
          <div className="flex-1 w-full space-y-2">
            {items.map((item, index) => {
              const Icon = item.icon;
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden relative ${
                    isOpen
                      ? "border-primary/20 bg-primary/[0.03] shadow-sm"
                      : "border-border bg-white hover:border-secondary/15 hover:shadow-sm"
                  }`}
                >
                  {/* Left accent bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-300 ${
                    isOpen ? "bg-primary" : "bg-transparent"
                  }`} />

                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center gap-4 p-5 text-left group"
                  >
                    {/* Icon */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isOpen
                        ? "bg-primary text-white"
                        : "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white"
                    }`}>
                      <Icon size={18} />
                    </div>

                    {/* Title + stat */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <span className={`font-bold text-base transition-colors ${
                          isOpen ? "text-primary" : "text-secondary group-hover:text-primary"
                        }`}>
                          {item.title}
                        </span>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="shrink-0 text-right hidden sm:block"
                          >
                            <div className="text-sm font-extrabold text-primary">{item.stat}</div>
                            <div className="text-[9px] text-muted uppercase tracking-wider">{item.statLabel}</div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Toggle */}
                    <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "border-primary bg-primary text-white"
                        : "border-border text-muted group-hover:border-primary group-hover:text-primary"
                    }`}>
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pl-[3.75rem]">
                          <p className="text-muted text-sm leading-relaxed">{item.content}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* ── Right — Image Panel ──────────────────────────── */}
          <div className="flex-1 relative flex items-center justify-center lg:sticky lg:top-24 self-start">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[420px] aspect-[4/5] flex items-end justify-center"
            >
              {/* Dark background panel */}
              <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary to-secondary/95 rounded-[3rem] overflow-hidden shadow-2xl shadow-secondary/25">
                {/* Dot grid inside panel */}
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "22px 22px" }}
                />
                {/* Accent orb top */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/20 rounded-full blur-2xl" />
                {/* Teal orb bottom-left */}
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/10 rounded-full blur-2xl" />

                {/* Bottom stats strip */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/5 border-t border-white/10 flex justify-around">
                  {[
                    { value: "1,284", label: "Claims/mo" },
                    { value: "48hr", label: "Turnaround" },
                    { value: "10+", label: "States" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-sm font-extrabold text-white">{s.value}</div>
                      <div className="text-[9px] text-white/40 font-semibold">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge — top-left (outside panel) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-6 -left-10 z-30 bg-white px-4 py-3 rounded-2xl shadow-xl border border-border flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                  <TrendingUp size={15} className="text-green-600" />
                </div>
                <div>
                  <div className="text-[10px] text-muted font-bold uppercase tracking-wide">Revenue Growth</div>
                  <div className="text-sm font-extrabold text-secondary">+20% avg.</div>
                </div>
              </motion.div>

              {/* Floating badge — top-right (outside panel) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-14 -right-8 z-30 bg-white px-4 py-3 rounded-2xl shadow-xl border border-border flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ShieldCheck size={15} className="text-primary" />
                </div>
                <div>
                  <div className="text-[10px] text-muted font-bold uppercase tracking-wide">Clean Claims</div>
                  <div className="text-sm font-extrabold text-secondary">99.9%</div>
                </div>
              </motion.div>

              {/* Floating badge — bottom-right (outside panel) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-16 -right-8 z-30 bg-secondary px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Award size={15} className="text-accent" />
                </div>
                <div>
                  <div className="text-[10px] text-white/45 font-bold uppercase tracking-wide">Compliance</div>
                  <div className="text-sm font-extrabold text-white">HIPAA Certified</div>
                </div>
              </motion.div>

              {/* Pulsing live dot — top of panel */}
              <div className="absolute top-5 right-6 z-30 flex items-center gap-1.5 bg-white/10 border border-white/20 px-2.5 py-1 rounded-full">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                </span>
                <span className="text-[9px] font-bold text-white/70">Live</span>
              </div>

              {/* Doctor image */}
              <motion.img
                src="https://i.ibb.co/GvTwDQvg/docto.webp"
                alt="Medical billing professional"
                className="relative z-10 w-[112%] h-[112%] max-w-none object-contain object-bottom drop-shadow-2xl -translate-y-[8%]"
                initial={{ x: "0%" }}
                whileHover={{ x: "-5%" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                referrerPolicy="no-referrer"
              />

              {/* Decorative dashed arrow */}
              <motion.div
                animate={{ x: [0, -6, 0], y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[28%] -left-12 z-20 text-primary/50"
              >
                <svg width="72" height="72" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 85 Q 40 15 85 45" strokeDasharray="6 6" />
                  <path d="M78 48 L 88 45 L 85 35" fill="currentColor" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Bottom smoke */}
      <div className="absolute bottom-0 left-0 w-full h-40 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-white via-white/60 to-transparent" />
      </div>
    </section>
  );
}
