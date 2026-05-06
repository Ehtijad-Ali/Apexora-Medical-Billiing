import { motion } from "motion/react";
import {
  BookOpen, Shield, FileText, BarChart2,
  Users2, Headphones, CheckCircle2, ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const modules = [
  { icon: BookOpen,   title: "Medical Billing & Coding",     desc: "ICD-10, CPT, HCPCS — master the language of healthcare billing from day one." },
  { icon: Shield,     title: "HIPAA Compliance & Ethics",    desc: "Learn the rules that protect patient data and keep providers out of legal trouble." },
  { icon: FileText,   title: "Claim Submission & Workflow",  desc: "End-to-end claim lifecycle — scrubbing, submission, tracking, and resubmission." },
  { icon: BarChart2,  title: "AR Management & Follow-Up",   desc: "How to reduce aging buckets, resolve denials, and recover outstanding revenue." },
  { icon: Users2,     title: "Credentialing & Contracting",  desc: "Provider enrollment with payers, CAQH profiles, and contract negotiation basics." },
  { icon: Headphones, title: "Patient Billing & Support",    desc: "Statements, payment plans, and handling patient billing disputes professionally." },
];

export default function TrainingOverview() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-3 block">
              Curriculum
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-secondary leading-[1.1] tracking-tight mb-4">
              6 Modules. <span className="text-primary">One Career.</span>
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-12 h-0.5 bg-primary rounded-full mb-4 origin-left"
            />
            <p className="text-muted text-base leading-relaxed">
              Every module is taught by certified RCM professionals with real-world experience — no theory-only fluff.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary/90 transition-colors group"
            >
              Enroll Now
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Module grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Left accent bar */}
                <div className="absolute left-0 top-0 w-[3px] h-0 bg-primary rounded-r-full group-hover:h-full transition-all duration-500" />

                {/* Module number */}
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted mb-3 block">
                  Module {String(i + 1).padStart(2, "0")}
                </span>

                <div className="w-11 h-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={20} />
                </div>

                <h3 className="font-bold text-secondary text-[15px] mb-2 group-hover:text-primary transition-colors duration-200 leading-snug">
                  {mod.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-3">{mod.desc}</p>
                <CheckCircle2 size={13} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
