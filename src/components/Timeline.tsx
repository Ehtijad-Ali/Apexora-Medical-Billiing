import { motion } from "motion/react";
import {
  Search,
  FileEdit,
  Send,
  ShieldAlert,
  CreditCard,
  LineChart,
} from "lucide-react";

const steps = [
  {
    title: "Eligibility Verification",
    description: "We verify patient coverage and benefits before the visit to prevent front-end denials.",
    icon: <Search size={22} />,
  },
  {
    title: "Coding & Charge Entry",
    description: "Certified coders translate services into accurate codes and enter charges with precision.",
    icon: <FileEdit size={22} />,
  },
  {
    title: "Clean Claim Submission",
    description: "Claims are scrubbed for errors and submitted electronically for faster processing.",
    icon: <Send size={22} />,
  },
  {
    title: "Denial Management",
    description: "Our team aggressively follows up on any denials or aging A/R to recover revenue.",
    icon: <ShieldAlert size={22} />,
  },
  {
    title: "Payment Posting",
    description: "Payments are accurately posted and reconciled against your bank deposits.",
    icon: <CreditCard size={22} />,
  },
  {
    title: "Performance Reporting",
    description: "Detailed analytics and insights to help you optimize your practice's performance.",
    icon: <LineChart size={22} />,
  },
];

export default function Timeline() {
  return (
    <section className="py-32 bg-secondary text-white overflow-hidden relative">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Our Process</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mt-3 mb-5">
            The Revenue Cycle, Perfected
          </h2>
          <p className="text-white/65 text-lg leading-relaxed">
            A seamless, end-to-end workflow designed to maximize your collections and minimize delays.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              {/* Step number */}
              <div className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em] mb-5">
                0{i + 1}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 bg-white/10 border border-white/15 rounded-xl flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                {step.icon}
              </div>

              <h3 className="text-base font-bold text-white mb-3 leading-snug group-hover:text-primary transition-colors duration-200">
                {step.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
