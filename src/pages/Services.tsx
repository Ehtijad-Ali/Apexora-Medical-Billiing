import { useSEO } from "../hooks/useSEO";
import ServicesComponent from "../components/Services";
import Timeline from "../components/Timeline";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";
import Benefits from "../components/Benefits";
import SpecialtiesComponent from "../components/Specialties";
import Features from "../components/Features";

export default function Services() {
  useSEO({
    title: "Medical Billing Services",
    description: "Explore Apexora's full range of medical billing services — billing & coding, AR management, credentialing, out-of-network negotiation, prior authorization, and eligibility verification for 75+ specialties.",
    keywords: "medical billing services, AR management, credentialing, prior authorization, eligibility verification, out-of-network negotiation, medical coding",
    canonical: "/services",
  });

  return (
    <div>
      <PageHeader
        eyebrow="Our Services"
        title="Comprehensive Revenue"
        highlight="Cycle Solutions"
        subtitle="From clean claims to denial recovery — full-service RCM solutions built for every specialty and every payer."
        backgroundImage="https://images.unsplash.com/photo-1542884748-2b87b36c6b90?q=80&w=1600&auto=format&fit=crop"
        badge="live"
        stats={[
          { value: "8+", label: "Core Services" },
          { value: "75+", label: "Specialties" },
          { value: "99.9%", label: "Claim Rate" },
          { value: "< 30d", label: "A/R Resolution" },
        ]}
        ctaLabel="Explore Services"
        ctaHref="#services"
      />
      
      <Reveal id="services-group">
        <div className="bg-white">
          <ServicesComponent />
          <SpecialtiesComponent />
        </div>
      </Reveal>

      <Reveal id="benefits">
        <div className="bg-white">
          <Benefits />
        </div>
      </Reveal>
      
      <Reveal id="process">
        <div className="bg-white">
          <Timeline />
        </div>
      </Reveal>

      <Reveal id="features">
        <div className="bg-secondary/5">
          <Features />
        </div>
      </Reveal>

    </div>
  );
}
