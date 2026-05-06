import { useSEO } from "../hooks/useSEO";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import ImpactSection from "../components/ImpactSection";
import Reveal from "../components/Reveal";
import Comparison from "../components/Comparison";
import Methodology from "../components/Methodology";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Phone, ArrowRight, ShieldCheck, Award, Clock } from "lucide-react";

export default function Home() {
  useSEO({
    title: "Expert Medical Billing & RCM Solutions",
    description: "Apexora Medical Billing delivers HIPAA-compliant revenue cycle management, medical billing & coding, AR management, and credentialing for 75+ specialties across 20+ states. 99.9% clean claim rate.",
    keywords: "medical billing, revenue cycle management, RCM, HIPAA compliant billing, medical coding, denial management, AR management, credentialing",
    canonical: "/",
  });

  return (
    <>
      <div id="home">
        <Hero />
      </div>
      
      <Reveal>
        <div className="bg-white">
          <Stats />
        </div>
      </Reveal>
      
      <Reveal id="why-us">
        <ImpactSection />
      </Reveal>

      <Reveal id="methodology">
        <Methodology />
      </Reveal>

      <Reveal>
        <div className="bg-white">
          <Comparison />
        </div>
      </Reveal>

      {/* CTA Banner */}
      <Reveal>
        <section className="py-24 bg-secondary relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "32px 32px" }}
          />
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-4 block">
                Get Started Today
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                Ready to Optimize Your{" "}
                <span className="text-primary">Revenue Cycle?</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Schedule a free consultation with Apexora's experts to learn how we can maximize your collections and eliminate billing headaches.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mb-10">
                {[
                  { icon: <ShieldCheck size={14} />, text: "HIPAA Compliant" },
                  { icon: <Award size={14} />, text: "Certified Coders" },
                  { icon: <Clock size={14} />, text: "24hr Response" },
                ].map((badge, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-white/8 border border-white/10 rounded-full">
                    <span className="text-accent">{badge.icon}</span>
                    <span className="text-white/70 text-xs font-semibold">{badge.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="btn-primary">
                  Schedule Free Consultation
                  <ArrowRight size={16} />
                </Link>
                <a href="tel:+923122277448" className="btn-secondary bg-white/8 border-white/15 text-white hover:bg-white/15 hover:border-white/25">
                  <Phone size={16} />
                  Call Us Now
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>

    </>
  );
}
