import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { TrendingUp, Search, Layers, Zap } from "lucide-react";

export default function Methodology() {
  const steps = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Enrollment & Credentialing",
      description: "We handle the complex paperwork to get your providers credentialed with all major payers quickly.",
      delay: 0.1,
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Claims Management",
      description: "Precision-driven claim entry and submission with a focus on clean-claim ratios above 98%.",
      delay: 0.2,
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Denial Management",
      description: "Our experts aggressively pursue denied claims, identifying root causes to prevent recurrence.",
      delay: 0.3,
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "A/R Recovery",
      description: "We systematically track every dollar owed, ensuring old accounts receivable are converted to cash.",
      delay: 0.4,
    },
  ];

  return (
    <section className="py-32 bg-secondary relative overflow-hidden">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header — left-aligned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Our Methodology</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mt-3 mb-5">
            The Apexora Path to{" "}
            <span className="text-primary italic">Financial Excellence</span>
          </h2>
          <p className="text-white/65 text-lg leading-relaxed">
            We've refined our billing lifecycle into a high-performance engine that maximizes your revenue while minimizing administrative burden.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: step.delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-7 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/30">
                <div className="text-white">{step.icon}</div>
              </div>
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mb-4">
                <span className="text-white/50 text-xs font-bold">{index + 1}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-3 leading-snug">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-primary to-rose-700 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-700" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                Ready to transform your practice?
              </h3>
              <p className="text-white/75 max-w-xl leading-relaxed">
                Join hundreds of healthcare providers who depend on our methodology to sustain their financial health. Let's start with a free audit.
              </p>
            </div>
            <Link to="/contact" className="btn-dark shrink-0">
              Get Free Consultation
              <TrendingUp className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
