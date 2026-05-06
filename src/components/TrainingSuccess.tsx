import { motion } from "motion/react";
import { GraduationCap, Star, TrendingUp, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const successStats = [
  { value: "50+",  label: "Graduates",        desc: "Students who completed the full 2-month program" },
  { value: "95%",  label: "Completion Rate",  desc: "Of enrolled students finish all 6 modules" },
  { value: "2 Month", label: "Average Duration", desc: "From zero knowledge to job-ready professional" },
  { value: "100%", label: "Practical Focus",  desc: "Hands-on training with real billing scenarios" },
];

const testimonials = [
  {
    name: "Sara K.",
    role: "Now working as Medical Biller",
    quote: "The HIPAA and compliance module alone was worth the entire course. My employer was impressed that I already understood payer rules on day one. Highly recommend to anyone serious about billing.",
    stars: 5,
  },
  {
    name: "Ahmed R.",
    role: "RCM Specialist",
    quote: "I was switching careers and nervous about starting over. The instructors were patient, the material was clear, and within 8 weeks I felt completely confident in claims and denial management.",
    stars: 5,
  },
  {
    name: "Maria T.",
    role: "Billing Coordinator",
    quote: "I had zero medical background before enrolling. The structured modules and hands-on exercises made everything click. Within two months I was job-ready and landed my first billing role.",
    stars: 5,
  },
];

export default function TrainingSuccess() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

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
            Student Success
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-secondary leading-[1.1] tracking-tight mb-5">
            Real Results, <span className="text-primary">Real Careers</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-12 h-0.5 bg-primary rounded-full mb-5 origin-left"
          />
          <p className="text-muted text-base leading-relaxed">
            Over 50 students have completed our 2-month intensive and gone on to build real careers in medical billing — here's what they're saying.
          </p>
        </motion.div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {successStats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-surface border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 w-[3px] h-0 bg-primary rounded-r-full group-hover:h-full transition-all duration-500" />
              <div className="text-3xl font-extrabold text-secondary tabular-nums mb-1">{s.value}</div>
              <div className="text-xs font-bold text-secondary/70 uppercase tracking-[0.14em] mb-2">{s.label}</div>
              <p className="text-[11px] text-muted leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col"
            >
              <div className="absolute left-0 top-0 w-[3px] h-0 bg-primary rounded-r-full group-hover:h-full transition-all duration-500" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} size={13} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted text-sm leading-relaxed mb-6 flex-1">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <GraduationCap size={16} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold text-secondary">{t.name}</div>
                  <div className="text-[11px] text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-secondary rounded-2xl p-8 lg:p-12 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "24px 24px" }}
          />
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/15 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-[60px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Enrollment Open</span>
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white leading-snug mb-3">
                Be the Next Success Story
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Join 50+ graduates who transformed their careers in just 2 months. Limited seats available — don't miss the next cohort.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary/90 transition-colors group"
              >
                Enroll Now
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+923122277448"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/8 border border-white/15 text-white text-sm font-bold rounded-xl hover:bg-white/15 transition-all duration-200"
              >
                <Clock size={15} />
                Ask About Schedule
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
