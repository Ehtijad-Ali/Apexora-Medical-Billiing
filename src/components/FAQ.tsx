import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Plus, Minus, MessageSquare, ArrowRight, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What specialties do you support?",
    answer:
      "We support over 75 specialties including Primary Care, Pediatrics, Cardiology, Radiology, Oncology, Behavioral Health, and more. Our certified coders have specific expertise in your field's unique billing requirements.",
    tag: "Services",
  },
  {
    question: "Are your services HIPAA compliant?",
    answer:
      "Yes, absolutely. We maintain the highest standards of HIPAA compliance with enterprise-grade encryption, secure data centers, and regular security audits to protect all patient information.",
    tag: "Compliance",
  },
  {
    question: "Can you help reduce claim denials?",
    answer:
      "Reducing denials is one of our core strengths. Our clean claim rate is 99.9%, achieved through rigorous front-end scrubbing, certified coding expertise, and proactive denial management workflows.",
    tag: "Billing",
  },
  {
    question: "Do you work with providers in all 50 states?",
    answer:
      "Yes, Apexora serves healthcare providers across the entire United States. We stay up-to-date with state-specific regulations and payer requirements nationwide.",
    tag: "Coverage",
  },
  {
    question: "Do you provide credentialing and contracting?",
    answer:
      "Yes, we offer full-service provider credentialing and payer contract management to help you join insurance panels and maintain your provider status without the administrative headache.",
    tag: "Services",
  },
  {
    question: "How quickly can onboarding begin?",
    answer:
      "Onboarding can typically begin within 7–14 business days. We have a streamlined implementation process designed to minimize disruption to your practice while we set up your account.",
    tag: "Onboarding",
  },
  {
    question: "What is your pricing model?",
    answer:
      "We typically operate on a percentage-of-collections basis, meaning we only get paid when you do. This aligns our incentives perfectly with your practice's financial success.",
    tag: "Pricing",
  },
  {
    question: "Can you integrate with my current EMR/EHR?",
    answer:
      "We have experience integrating with over 50 different EMR/EHR systems. Our technical team works to ensure seamless data flow between your clinical and billing workflows.",
    tag: "Technology",
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "border-primary/20 bg-primary/[0.03] shadow-sm"
          : "border-border bg-white hover:border-secondary/15 hover:shadow-sm"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-5 text-left group"
      >
        {/* Number badge */}
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-[11px] font-extrabold transition-colors duration-300 ${
          isOpen
            ? "bg-primary text-white"
            : "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white"
        }`}>
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Question + tag */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <span className={`font-bold text-[15px] leading-snug transition-colors ${
              isOpen ? "text-primary" : "text-secondary group-hover:text-primary"
            }`}>
              {faq.question}
            </span>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="shrink-0 text-[9px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full border border-primary/20 hidden sm:block"
              >
                {faq.tag}
              </motion.span>
            )}
          </div>
        </div>

        {/* Toggle */}
        <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${
          isOpen
            ? "border-primary bg-primary text-white"
            : "border-border text-muted group-hover:border-primary group-hover:text-primary"
        }`}>
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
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
              <p className="text-muted text-sm leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-surface relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">

          {/* ── Left — Header + CTA ──────────────────── */}
          <div className="lg:w-[340px] shrink-0 lg:sticky lg:top-28 self-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="section-eyebrow">FAQ</span>
              <h2 className="section-title mt-3 mb-5">Common Questions</h2>
              <p className="section-subtitle mb-8">
                Everything you need to know about partnering with Apexora. Can't find the answer you're looking for? Reach out directly.
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { value: "8", label: "Topics Covered" },
                  { value: "75+", label: "Specialties" },
                  { value: "99.9%", label: "Claim Rate" },
                  { value: "24/7", label: "Support" },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl border border-border p-3.5 shadow-sm">
                    <div className="text-lg font-extrabold text-secondary">{s.value}</div>
                    <div className="text-[10px] font-semibold text-muted">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA card */}
              <div className="bg-secondary rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-accent mb-4 relative z-10">
                  <MessageSquare size={20} />
                </div>
                <h3 className="font-bold text-white text-sm mb-2 relative z-10">Still have questions?</h3>
                <p className="text-white/50 text-xs leading-relaxed mb-5 relative z-10">
                  Our experts are available around the clock to help you find answers.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-bold text-white bg-primary px-4 py-2.5 rounded-xl hover:bg-primary/90 transition-colors relative z-10">
                  Contact Us <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* ── Right — Accordion ─────────────────────── */}
          <div className="flex-1 w-full space-y-2">
            {/* Category hint */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 mb-4"
            >
              <HelpCircle size={14} className="text-muted" />
              <span className="text-[11px] text-muted font-semibold uppercase tracking-[0.15em]">
                {faqs.length} questions answered
              </span>
            </motion.div>

            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
