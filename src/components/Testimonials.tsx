import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Our collections improved within 90 days and denials dropped significantly. The transition was seamless.",
    author: "Dr. Sarah Mitchell",
    specialty: "Primary Care Physician",
    rating: 5,
  },
  {
    quote: "The team feels like an extension of our practice operations. Their communication is top-notch.",
    author: "James Wilson",
    specialty: "Practice Manager, Cardiology",
    rating: 5,
  },
  {
    quote: "Fast communication, transparent reporting, and measurable ROI. Highly recommend their services.",
    author: "Dr. Robert Chen",
    specialty: "Radiology Group Director",
    rating: 5,
  },
  {
    quote: "Apexora transformed our billing process. We've seen a 25% increase in revenue since partnering with them.",
    author: "Dr. Emily Parker",
    specialty: "Pediatrician",
    rating: 5,
  },
  {
    quote: "The credentialing service saved us months of paperwork. They are true professionals in every sense.",
    author: "Michael Ross",
    specialty: "Clinic Administrator",
    rating: 5,
  },
  {
    quote: "Their expertise in out-of-network negotiations is unmatched. We are finally getting paid what we deserve.",
    author: "Dr. David Miller",
    specialty: "Orthopedic Surgeon",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface overflow-hidden relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-14">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title mt-3 mb-5">Trusted by Providers Nationwide</h2>
          <p className="section-subtitle">
            Hear from the practices that have transformed their revenue cycle with Apexora.
          </p>
        </div>
      </div>

      {/* Scrolling row */}
      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: [0, -2880] }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 whitespace-nowrap"
        >
          {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`${t.author}-${i}`}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border relative group/card hover:border-primary/20 hover:shadow-md transition-all duration-300 min-w-[380px] max-w-[420px] whitespace-normal"
            >
              <Quote
                className="absolute top-7 right-7 text-secondary/5 group-hover/card:text-primary/10 transition-colors"
                size={44}
              />

              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-muted text-base italic mb-7 leading-relaxed">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm group-hover/card:bg-primary group-hover/card:text-white transition-all duration-300">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-secondary text-sm">{t.author}</div>
                  <div className="text-xs text-muted">{t.specialty}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
