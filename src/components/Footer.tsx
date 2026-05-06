import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Facebook, Instagram, Linkedin, Phone, Mail, MapPin,
  ChevronRight, ArrowRight, ShieldCheck, Clock, Award,
} from "lucide-react";
import { UpworkIcon, FiverrIcon } from "./CustomIcons";

interface FooterProps {
  onShowPrivacy: () => void;
  onShowTerms: () => void;
}

const socialLinks = [
  { href: "https://www.facebook.com/profile.php?id=61570998243669", icon: <Facebook size={15} />, label: "Facebook" },
  { href: "https://www.instagram.com/apexoramedical/", icon: <Instagram size={15} />, label: "Instagram" },
  { href: "https://www.linkedin.com/in/apexora-medical-billing-solutions-64a46a402/", icon: <Linkedin size={15} />, label: "LinkedIn" },
  { href: "https://www.upwork.com/freelancers/noorb1", icon: <UpworkIcon size={15} />, label: "Upwork" },
  { href: "https://www.fiverr.com/sellers/noorbaig24/edit", icon: <FiverrIcon size={15} />, label: "Fiverr" },
];

const serviceLinks = [
  "Medical Billing & Coding",
  "Accounts Receivable",
  "Credentialing & Contracting",
  "Out of Network Negotiation",
  "Prior & Retro Authorization",
  "Eligibility Verification",
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Training Program", to: "/training" },
  { label: "Why Choose Us", to: "/about" },
  { label: "FAQ", to: "/contact" },
  { label: "Contact Us", to: "/contact" },
];

const contactInfo = [
  { icon: <Phone size={15} />, label: "Call Us", value: "+92 3122277448", href: "tel:+923122277448" },
  { icon: <Mail size={15} />, label: "Email Us", value: "info@apexoramedicalbilling.com", href: "mailto:info@apexoramedicalbilling.com" },
  { icon: <MapPin size={15} />, label: "Location", value: "Zulfiqarabad, Gilgit-Baltistan, Pakistan", href: null },
];

const trustBadges = [
  { icon: <ShieldCheck size={13} />, label: "HIPAA Compliant" },
  { icon: <Clock size={13} />, label: "24/7 Support" },
  { icon: <Award size={13} />, label: "Certified Experts" },
];

export default function Footer({ onShowPrivacy, onShowTerms }: FooterProps) {
  return (
    <footer className="bg-secondary text-white relative overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      {/* Background accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* ── CTA Banner ─────────────────────────────────── */}
      <div className="relative border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2">
                Get Started Today
              </p>
              <h2 className="text-2xl lg:text-3xl font-bold text-white leading-snug">
                Ready to Maximize Your{" "}
                <span className="text-primary">Revenue Cycle?</span>
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link to="/contact" className="btn-primary">
                Free Consultation
                <ArrowRight size={15} />
              </Link>
              <a
                href="tel:+923122277448"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-white/8 border border-white/15 text-white hover:bg-white/15 transition-all duration-200"
              >
                <Phone size={15} />
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main grid ──────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid lg:grid-cols-4 gap-10 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="block mb-6">
              <div className="inline-flex bg-white/10 p-2 rounded-xl border border-white/10">
                <img
                  src="https://i.ibb.co/KjqgY0J2/Whats-App-Image-2026-04-05-at-10-26-17-PM.jpg"
                  alt="Apexora Medical Billing"
                  className="h-11 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Customized, reliable, and efficient medical billing services for healthcare providers — driving revenue and reducing administrative burden nationwide.
            </p>

            {/* Trust badges */}
            <div className="flex flex-col gap-2 mb-7">
              {trustBadges.map((b) => (
                <div key={b.label} className="flex items-center gap-2 text-xs text-white/40 font-semibold">
                  <span className="text-accent">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.label}
                  className="w-8 h-8 bg-white/8 border border-white/10 rounded-lg flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-200"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-white/60 mb-6 pb-3 border-b border-white/8">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="text-white/45 text-sm hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={12} className="text-primary/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links column */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-white/60 mb-6 pb-3 border-b border-white/8">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/45 text-sm hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={12} className="text-primary/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.18em] text-white/60 mb-6 pb-3 border-b border-white/8">
              Contact Info
            </h4>
            <ul className="space-y-5">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-start gap-3 group">
                  <div className="w-8 h-8 bg-white/8 border border-white/10 rounded-lg flex items-center justify-center text-primary shrink-0 mt-0.5 group-hover:bg-primary group-hover:border-primary transition-all duration-200">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] text-white/30 font-bold uppercase tracking-wider mb-0.5">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-semibold text-white/70 hover:text-white transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold text-white/70">{item.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Mini CTA */}
            <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-xs text-white/40 mb-3 leading-relaxed">
                Get a free revenue cycle analysis for your practice.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-white transition-colors group"
              >
                Book Free Consultation
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-white/8 h-[220px] relative group shadow-xl shadow-black/20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d403.94466967713043!2d74.35473054145753!3d35.90885527304088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e64908c8d08aed%3A0xb0c9dc655d2ce6a0!2sApexora%20Medical%20Billing%20Company!5e0!3m2!1sen!2s!4v1776117228019!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale-[80%] opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          />
          <div className="absolute inset-0 pointer-events-none border-[8px] border-secondary/40 rounded-2xl" />
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/25 text-xs">
            © 2026 Apexora Medical Billing Company. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-xs text-white/25">
            <button onClick={onShowPrivacy} className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span className="text-white/10">|</span>
            <button onClick={onShowTerms} className="hover:text-white transition-colors cursor-pointer">Terms of Service</button>
            <span className="text-white/10">|</span>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
