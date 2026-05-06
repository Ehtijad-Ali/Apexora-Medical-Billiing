import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck, History, UserPlus, Handshake,
  FileCheck, SearchCheck, ArrowRight, ChevronRight,
  X, CheckCircle2, TrendingUp,
} from "lucide-react";

const services = [
  {
    id: "billing",
    title: "Medical Billing & Coding",
    description: "Accurate coding, clean claims, and faster reimbursements through precision-driven workflows.",
    icon: ClipboardCheck,
    stat: "99.9%", statLabel: "clean claim rate",
    tags: ["ICD-10 & CPT", "Claim Scrubbing"],
    details: "Our certified coders ensure every claim is optimized for maximum reimbursement while maintaining strict compliance. We use advanced scrubbing tools to catch errors before submission, reducing denial rates significantly.",
    features: ["ICD-10 & CPT Expertise", "Claim Scrubbing", "Electronic Submission", "Compliance Audits"],
    accent: "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white",
  },
  {
    id: "ar",
    title: "Accounts Receivable",
    description: "Aggressive follow-up on aging claims, denials, and unpaid balances to recover every dollar.",
    icon: History,
    stat: "< 30d", statLabel: "avg. resolution",
    tags: ["Denial Management", "A/R Recovery"],
    details: "We don't leave money on the table. Our A/R team works tirelessly to resolve denials and aging accounts. We analyze denial patterns to prevent future occurrences and ensure a steady cash flow.",
    features: ["Denial Management", "Old A/R Recovery", "Payer Follow-up", "Appeal Processing"],
    accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
  },
  {
    id: "credentialing",
    title: "Credentialing & Contracting",
    description: "Provider enrollment and payer contract management to expand your network reach.",
    icon: UserPlus,
    stat: "All Payers", statLabel: "network coverage",
    tags: ["Payer Enrollment", "CAQH Mgmt"],
    details: "Simplify the complex process of joining insurance panels and managing your provider contracts. We handle the paperwork, follow-ups, and re-credentialing so you can focus on patient care.",
    features: ["Payer Enrollment", "CAQH Management", "Contract Negotiation", "Re-credentialing"],
    accent: "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white",
  },
  {
    id: "negotiation",
    title: "Out of Network Negotiation",
    description: "Optimize reimbursements for OON claims through expert negotiation strategies.",
    icon: Handshake,
    stat: "↑ 25%", statLabel: "avg. rate increase",
    tags: ["Single Case Agreements", "OON Strategy"],
    details: "Maximize your revenue from out-of-network services with our specialized negotiation team. We understand payer policies and use data-driven strategies to secure the highest possible reimbursements.",
    features: ["Single Case Agreements", "Payer Relations", "Data-Driven Strategy", "Maximized ROI"],
    accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
  },
  {
    id: "authorization",
    title: "Prior & Retro Authorization",
    description: "Faster approvals and retroactive resolution support to prevent front-end denials.",
    icon: FileCheck,
    stat: "48hr", statLabel: "avg. approval time",
    tags: ["Pre-Auth Mgmt", "Retro Approvals"],
    details: "We handle the administrative burden of authorizations, ensuring your services are covered from the start. Our team works proactively to secure approvals and resolve any retroactive issues.",
    features: ["Pre-Auth Management", "Retroactive Approvals", "Clinical Documentation", "Status Tracking"],
    accent: "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white",
  },
  {
    id: "eligibility",
    title: "Insurance Eligibility Verification",
    description: "Prevent denials with front-end validation of patient coverage and benefits.",
    icon: SearchCheck,
    stat: "Real-Time", statLabel: "verification",
    tags: ["Benefit Breakdown", "Coverage Alerts"],
    details: "Real-time verification ensures you know exactly what's covered before the patient even walks in. We verify co-pays, deductibles, and coverage limits to reduce billing surprises.",
    features: ["Real-time Verification", "Benefit Breakdown", "Co-pay Calculation", "Coverage Alerts"],
    accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
  },
  {
    id: "audit",
    title: "Compliance & Audit Support",
    description: "Stay ahead of regulatory changes with proactive audits and compliance monitoring.",
    icon: FileCheck,
    stat: "HIPAA", statLabel: "fully compliant",
    tags: ["Internal Audits", "Risk Assessment"],
    details: "Our compliance team performs regular internal audits to ensure your practice adheres to all federal and state regulations. We provide detailed reports and corrective action plans to mitigate risk.",
    features: ["Internal Audits", "Risk Assessment", "Policy Development", "Regulatory Updates"],
    accent: "bg-primary/8 text-primary group-hover:bg-primary group-hover:text-white",
  },
  {
    id: "reporting",
    title: "Advanced Financial Analytics",
    description: "Deep insights into your practice's financial health with custom reporting tools.",
    icon: TrendingUp,
    stat: "Custom", statLabel: "KPI dashboards",
    tags: ["Trend Analysis", "KPI Tracking"],
    details: "Go beyond basic billing with our advanced analytics platform. We provide deep insights into your revenue cycle, identifying trends, opportunities for growth, and areas for improvement.",
    features: ["Custom Dashboards", "Trend Analysis", "KPI Tracking", "Predictive Modeling"],
    accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white",
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null);
  const [showAll, setShowAll] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);

  const displayedServices = showAll ? services : services.slice(0, 6);

  const handleLearnMore = (service: (typeof services)[0]) => {
    setSelectedService(service);
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Our Services</span>
            <h2 className="section-title mt-3 mb-4">Comprehensive Revenue Cycle Management</h2>
            <p className="section-subtitle">
              From clean claims to denial recovery, we help providers improve collections and reduce administrative burden.
            </p>
          </div>
          {/* Trust pill row */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {["HIPAA Compliant", "75+ Specialties", "10 States"].map((t) => (
              <span key={t} className="text-[11px] font-bold px-3 py-1.5 bg-surface border border-border rounded-full text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedServices.map((service, i) => {
            const Icon = service.icon;
            const isSelected = selectedService?.id === service.id;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className={`relative rounded-2xl border transition-all duration-300 group overflow-hidden flex flex-col ${
                  isSelected
                    ? "bg-secondary border-secondary shadow-2xl shadow-secondary/20"
                    : "bg-white border-border shadow-sm hover:shadow-lg hover:border-secondary/10"
                }`}
              >
                {/* Top accent stripe on hover */}
                {!isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
                )}

                {/* Card number badge */}
                <div className={`absolute top-5 right-5 text-[10px] font-extrabold tabular-nums ${
                  isSelected ? "text-white/20" : "text-secondary/10"
                }`}>
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="p-7 flex flex-col flex-1">
                  {/* Icon + stat */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isSelected ? "bg-primary text-white" : service.accent
                    }`}>
                      <Icon size={20} />
                    </div>
                    <div className="text-right">
                      <div className={`text-base font-extrabold ${isSelected ? "text-accent" : "text-primary"}`}>
                        {service.stat}
                      </div>
                      <div className={`text-[9px] font-semibold uppercase tracking-wide ${isSelected ? "text-white/40" : "text-muted"}`}>
                        {service.statLabel}
                      </div>
                    </div>
                  </div>

                  <h3 className={`text-base font-bold mb-2.5 leading-snug ${isSelected ? "text-white" : "text-secondary"}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-5 flex-1 ${isSelected ? "text-white/55" : "text-muted"}`}>
                    {service.description}
                  </p>

                  {/* Feature tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? "bg-white/10 border-white/15 text-white/60"
                            : "bg-surface border-border text-muted"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Divider + CTA */}
                  <div className={`pt-4 border-t ${isSelected ? "border-white/10" : "border-border"}`}>
                    <button onClick={() => handleLearnMore(service)} className="btn-ghost text-sm">
                      Learn More <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {!showAll && (
          <div className="mt-10 text-center">
            <button onClick={() => setShowAll(true)} className="btn-secondary">
              Show 2 More Services
            </button>
          </div>
        )}

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          {selectedService && (
            <motion.div
              ref={detailsRef}
              key={selectedService.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 rounded-3xl border border-border overflow-hidden shadow-lg"
            >
              {/* Panel top bar */}
              <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />

              <div className="p-8 lg:p-12 bg-surface relative">
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-5 right-5 p-2 bg-white rounded-full border border-border shadow-sm hover:bg-surface transition-colors"
                >
                  <X size={16} className="text-muted" />
                </button>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                      {<selectedService.icon size={24} />}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-secondary mb-4">{selectedService.title}</h3>
                    <p className="text-muted leading-relaxed mb-8">{selectedService.details}</p>
                    <div className="flex flex-wrap gap-3">
                      <Link to="/contact" className="btn-primary">Get Started</Link>
                      <button onClick={() => setSelectedService(null)} className="btn-secondary">Close</button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedService.features?.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white p-4 rounded-xl border border-border shadow-sm flex items-center gap-3 group hover:border-primary/20 hover:shadow-md transition-all duration-200"
                      >
                        <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="text-accent" size={15} />
                        </div>
                        <span className="font-semibold text-secondary text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 text-center">
          <Link to="/contact" className="btn-ghost">
            View All Solutions <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
