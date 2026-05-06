import { useSEO } from "../hooks/useSEO";
import ContactComponent from "../components/Contact";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";
import FAQ from "../components/FAQ";

export default function Contact() {
  useSEO({
    title: "Contact Us",
    description: "Get in touch with Apexora Medical Billing for a free revenue cycle consultation. Our certified RCM experts are ready to help you maximize collections and reduce billing headaches.",
    keywords: "contact medical billing, free billing consultation, revenue cycle consultation, medical billing help",
    canonical: "/contact",
  });

  return (
    <div>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's Optimize Your"
        highlight="Revenue Cycle"
        subtitle="Reach out for a free consultation. Our RCM experts are ready to help you maximize collections and reduce administrative burden."
        backgroundImage="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop"
        badge="live"
        stats={[
          { value: "< 24hrs", label: "Response Time" },
          { value: "24/7", label: "Available" },
          { value: "Free", label: "Consultation" },
          { value: "HIPAA", label: "Secure" },
        ]}
        ctaLabel="Open Contact Form"
        ctaHref="#contact"
      />
      
      <Reveal id="contact">
        <ContactComponent />
      </Reveal>

      <Reveal id="faq">
        <div className="bg-slate-50">
          <FAQ />
        </div>
      </Reveal>
    </div>
  );
}
