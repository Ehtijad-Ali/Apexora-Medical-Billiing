import { motion } from "motion/react";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck, MessageSquare, Clock, ArrowRight } from "lucide-react";

const CONTACT_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfL76g1-sS7vSNJqY5NYniBzkhUc_iroQUZJbmyldFE7X8UKA/viewform";

export default function Contact() {
  const handleOpenForm = () => {
    window.open(CONTACT_FORM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <span className="section-eyebrow">Contact Us</span>
          <h2 className="section-title mt-3 mb-5">Ready to Optimize Your Revenue Cycle?</h2>
          <p className="section-subtitle">
            Schedule a free consultation with Apexora's experts to learn how we can help your organization succeed.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-6 mb-10">
              {[
                { icon: <Phone size={22} />, label: "Phone", value: "+92 3122277448" },
                { icon: <Mail size={22} />, label: "Email", value: "info@apexoramedicalbilling.com" },
                { icon: <MapPin size={22} />, label: "Location", value: "Zulfiqarabad, Gilgit-Baltistan, Pakistan" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-muted uppercase tracking-[0.15em] mb-1">
                      {item.label}
                    </div>
                    <div className="text-base font-bold text-secondary">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: <Clock size={16} />, value: "< 24hrs", label: "Response time" },
                { icon: <MessageSquare size={16} />, value: "24/7", label: "Support available" },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border border-border p-4 flex items-center gap-3 shadow-sm">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-secondary">{s.value}</div>
                    <div className="text-[10px] text-muted font-semibold">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* HIPAA badge */}
            <div className="p-5 bg-white rounded-2xl border border-border shadow-sm flex items-center gap-4">
              <div className="w-11 h-11 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                <ShieldCheck size={22} />
              </div>
              <div>
                <div className="font-bold text-secondary text-sm">HIPAA Compliant</div>
                <div className="text-xs text-muted">Secure communication & data handling</div>
              </div>
            </div>
          </motion.div>

          {/* Right — CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-3xl shadow-xl shadow-secondary/5 border border-border overflow-hidden"
          >
            {/* Top accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />

            <div className="p-10 lg:p-12 flex flex-col items-center text-center">
              {/* Icon */}
              <div className="w-20 h-20 bg-primary/8 rounded-full flex items-center justify-center mb-6">
                <MessageSquare size={36} className="text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-secondary mb-3">Get a Free Consultation</h3>
              <p className="text-muted leading-relaxed mb-8 max-w-xs">
                Fill out our quick consultation form and one of our RCM experts will get back to you within 24 hours.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {["No Commitment", "Free Analysis", "Expert Advice", "Fast Response"].map((tag) => (
                  <span key={tag} className="text-[11px] font-bold px-3 py-1.5 bg-surface border border-border rounded-full text-muted">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={handleOpenForm}
                className="btn-primary w-full justify-center text-base py-4 mb-4"
              >
                <ExternalLink size={18} />
                Open Consultation Form
              </button>

              <p className="text-xs text-muted flex items-center gap-1.5">
                <ArrowRight size={11} />
                You'll be redirected to Google Forms in a new tab
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
