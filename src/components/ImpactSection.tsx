import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Zap, TrendingUp, DollarSign,
  Users, ArrowRight, CheckCircle2,
} from "lucide-react";

const differentiators = [
  {
    icon: ShieldCheck,
    title: "HIPAA-Compliant at Every Step",
    desc: "Enterprise-grade encryption, strict access controls, and regular audits keep your patient data fully protected.",
    iconClass: "bg-primary/8 text-primary",
    accentClass: "hover:border-primary/30",
  },
  {
    icon: Zap,
    title: "Faster Claims, Faster Cash Flow",
    desc: "Our streamlined submission workflows reduce turnaround to under 48 hours — so you get paid sooner.",
    iconClass: "bg-accent/10 text-accent",
    accentClass: "hover:border-accent/30",
  },
  {
    icon: TrendingUp,
    title: "Proactive Denial Management",
    desc: "We catch errors before submission and aggressively follow up on every denial to recover maximum revenue.",
    iconClass: "bg-green-50 text-green-600",
    accentClass: "hover:border-green-200",
  },
  {
    icon: DollarSign,
    title: "Zero Overhead, Full Expertise",
    desc: "Get certified billing experts at a fraction of in-house staffing costs — no benefits, no training burden.",
    iconClass: "bg-primary/8 text-primary",
    accentClass: "hover:border-primary/30",
  },
  {
    icon: Users,
    title: "A Dedicated Team, Not a Ticket Queue",
    desc: "You get a named account manager available around the clock — not an anonymous support inbox.",
    iconClass: "bg-accent/10 text-accent",
    accentClass: "hover:border-accent/30",
  },
];

export default function ImpactSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-3 block">
            Why Apexora
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-secondary leading-[1.1] tracking-tight mb-5">
            What You <span className="text-primary">Get</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-12 h-0.5 bg-primary rounded-full mb-5 origin-left"
          />
          <p className="text-muted text-base leading-relaxed">
            We don't just process claims — we become an extension of your practice, protecting every dollar you've earned.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {differentiators.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`group bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${item.accentClass}`}
              >
                {/* Hover accent bar */}
                <div className="absolute left-0 top-0 w-[3px] h-0 bg-primary rounded-r-full group-hover:h-full transition-all duration-500" />

                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${item.iconClass}`}>
                  <Icon size={20} />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-secondary text-[15px] group-hover:text-primary transition-colors duration-200 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-muted text-sm leading-relaxed mb-3">{item.desc}</p>
                <CheckCircle2 size={13} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: differentiators.length * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="bg-secondary rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "20px 20px" }}
            />
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-3">Get Started</p>
              <h3 className="text-xl font-bold text-white leading-snug mb-3">
                Ready to Maximize Your Revenue?
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Get a free revenue cycle analysis and see what you're leaving on the table.
              </p>
            </div>
            <Link
              to="/contact"
              className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary/90 transition-colors group self-start"
            >
              Free Analysis
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
