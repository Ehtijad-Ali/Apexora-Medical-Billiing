import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  CheckCircle2, Award, Users, MapPin,
  ShieldCheck, TrendingUp, Clock, ArrowRight,
} from "lucide-react";

interface AboutProps {
  onShowTeam?: () => void;
}

const features = [
  {
    icon: Users,
    title: "10+ Certified Coders",
    text: "Deep expertise across 75+ medical specialties",
  },
  {
    icon: MapPin,
    title: "Operating in 10 States",
    text: "Rapidly expanding nationwide network",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA Compliant",
    text: "Enterprise-grade security & data protection",
  },
  {
    icon: CheckCircle2,
    title: "99.9% Acceptance Rate",
    text: "Precision-driven claim processing",
  },
];

const imageStats = [
  { value: "99.9%", label: "Claim Rate" },
  { value: "75+", label: "Specialties" },
  { value: "10+", label: "States" },
];

export default function About({ onShowTeam }: AboutProps) {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Section header ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-16"
        >
          <span className="section-eyebrow">About Us</span>
          <h2 className="section-title mt-3 mb-5">
            Your Trusted Partner in Revenue Cycle Management
          </h2>
          <p className="section-subtitle">
            Apexora is one of the most trusted revenue cycle management partners providing offshore support with the utmost efficiency. We revolutionize how healthcare providers leverage administrative support to drive growth and success.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left — Image panel ────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl group h-[540px]">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
                alt="Medical Professionals"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />

              {/* Bottom stats strip */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
                <div>
                  <div className="text-4xl font-bold text-white mb-1">Est. 2026</div>
                  <div className="text-primary font-bold uppercase tracking-[0.18em] text-xs">Startup Innovation</div>
                </div>
                <div className="flex gap-4">
                  {imageStats.map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-lg font-extrabold text-white">{s.value}</div>
                      <div className="text-[9px] text-white/50 font-semibold">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-accent" />
            </div>

            {/* Floating badge — top right */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 z-20 bg-white p-4 rounded-2xl shadow-xl border border-border flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Award size={22} />
              </div>
              <div>
                <div className="text-sm font-bold text-secondary">Certified</div>
                <div className="text-[10px] text-muted font-bold uppercase tracking-wider">Billing Experts</div>
              </div>
            </motion.div>

            {/* Floating badge — middle left */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute top-1/2 -left-8 z-20 bg-secondary px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <TrendingUp size={15} className="text-accent" />
              </div>
              <div>
                <div className="text-[10px] text-white/45 font-bold uppercase tracking-wide">Revenue Lift</div>
                <div className="text-sm font-extrabold text-white">+20% avg.</div>
              </div>
            </motion.div>

            {/* Floating badge — bottom right */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-5 -right-5 z-20 bg-white px-4 py-3 rounded-2xl shadow-xl border border-border flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <Clock size={15} className="text-green-600" />
              </div>
              <div>
                <div className="text-[10px] text-muted font-bold uppercase tracking-wide">Response Time</div>
                <div className="text-sm font-extrabold text-secondary">&lt; 24 hrs</div>
              </div>
            </motion.div>

            {/* Decorative ring */}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-dashed border-primary/20 rounded-full pointer-events-none" />
          </motion.div>

          {/* ── Right — Content ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Intro */}
            <p className="text-muted text-lg mb-10 leading-relaxed">
              At{" "}
              <span className="text-secondary font-bold">Apexora Medical Billing Company</span>,
              we deliver customized, reliable, and efficient billing services to healthcare providers. Our full-service solutions streamline operations, ensure compliance, and accelerate cash flow — so you can focus on what matters most: patient care.
            </p>

            {/* Feature cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex gap-4 p-4 rounded-2xl border border-border bg-white hover:border-primary/20 hover:bg-primary/[0.02] hover:shadow-sm transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Left accent bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary rounded-l-2xl scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />
                    <div className="w-10 h-10 bg-primary/8 rounded-xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-200">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="font-bold text-secondary text-sm group-hover:text-primary transition-colors duration-200">{item.title}</div>
                      <div className="text-xs text-muted mt-0.5 leading-relaxed">{item.text}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Mission statement */}
            <div className="p-5 bg-surface rounded-2xl border border-border mb-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-primary/60 to-accent" />
              <p className="text-sm text-muted leading-relaxed italic">
                "Our mission is to be the most reliable offshore RCM partner — delivering accuracy, compliance, and measurable revenue growth to every healthcare provider we serve."
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Award size={12} className="text-primary" />
                </div>
                <span className="text-xs font-bold text-secondary">Apexora Leadership Team</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  if (onShowTeam) onShowTeam();
                  setTimeout(() => {
                    document.getElementById("team")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="btn-primary"
              >
                Meet Our Team
                <ArrowRight size={16} />
              </button>
              <Link to="/contact" className="btn-secondary">
                Get a Free Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
