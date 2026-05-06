import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Zap, CheckCircle2, DollarSign,
  TrendingUp, Search, UserCheck, BarChart3, ChevronRight
} from "lucide-react";
import { useRef } from "react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reliable Compliance",
    text: "Full HIPAA-compliant workflows to keep your practice protected.",
  },
  {
    icon: Zap,
    title: "Faster Turnaround",
    text: "Streamlined processes that cut claim submission time in half.",
  },
  {
    icon: CheckCircle2,
    title: "Quality RPO Services",
    text: "Revenue process outsourcing held to the highest accuracy standards.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective Hiring",
    text: "Expert billing talent at a fraction of in-house staffing costs.",
  },
  {
    icon: TrendingUp,
    title: "Profit Maximization",
    text: "Every dollar captured through denial prevention and A/R recovery.",
  },
  {
    icon: Search,
    title: "Claim Scrubbing",
    text: "Meticulous pre-submission checks that keep rejection rates near zero.",
  },
  {
    icon: UserCheck,
    title: "Credentialing Support",
    text: "End-to-end payer enrollment so your providers get paid faster.",
  },
  {
    icon: BarChart3,
    title: "Financial Analytics",
    text: "Detailed reports and KPI dashboards for smarter business decisions.",
  },
];

export default function Benefits() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 0.6], ["0%", "80%"]);

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-16">

          {/* ── Left — header + cards ─────────────────────────── */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-10"
            >
              <span className="section-eyebrow">Why Apexora</span>
              <h2 className="section-title mt-3 mb-4">What You Get</h2>
              <p className="section-subtitle max-w-lg">
                A complete revenue cycle partnership — from first claim to final payment — built to grow with your practice.
              </p>
            </motion.div>

            {/* Benefit cards — 2-column grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3 }}
                    className="group relative flex gap-4 p-5 rounded-xl border border-border bg-white hover:border-primary/20 hover:shadow-md hover:bg-surface transition-all duration-300"
                  >
                    {/* Left accent bar */}
                    <div className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                      <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-secondary group-hover:text-primary transition-colors duration-300 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed">{item.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to="/contact" className="btn-primary">
                Book Free Consultation
                <ChevronRight size={16} />
              </Link>
            </motion.div>
          </div>

          {/* ── Middle — scroll line ───────────────────────────── */}
          <div className="hidden lg:block w-px h-[640px] bg-border relative self-center shrink-0">
            <motion.div
              style={{ height: lineHeight }}
              className="absolute top-[5%] w-[2px] bg-primary left-[-0.5px] rounded-full"
            />
          </div>

          {/* ── Right — image + floating cards ─────────────────── */}
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Background shape */}
              <div className="absolute inset-x-6 bottom-0 top-12 bg-gradient-to-b from-primary/5 to-accent/5 rounded-3xl -z-10" />

              {/* Doctor image */}
              <div className="relative group translate-y-8">
                <img
                  src="https://i.ibb.co/tMV70k92/doctor.webp"
                  alt="Medical professional"
                  className="w-full max-w-[480px] mx-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating card — success rate */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                animate={{ y: [0, -8, 0] }}
                className="absolute bottom-16 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-border z-20 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-muted text-[10px] font-bold uppercase tracking-wider">Success Rate</p>
                  <p className="text-xl font-extrabold text-secondary">99.8%</p>
                </div>
              </motion.div>

              {/* Floating card — claims processed */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.65, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                animate={{ y: [0, 8, 0] }}
                className="absolute top-12 -right-4 bg-secondary p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 size={20} className="text-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Clean Claims</p>
                  <p className="text-xl font-extrabold text-white">99.9%</p>
                </div>
              </motion.div>

              {/* Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-[100px] -z-10" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
