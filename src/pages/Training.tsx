import { useSEO } from "../hooks/useSEO";
import TrainingComponent from "../components/Training";
import TrainingOverview from "../components/TrainingOverview";
import TrainingSuccess from "../components/TrainingSuccess";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";
import EnrollmentModal from "../components/EnrollmentModal";
import React, { useState } from "react";

export default function Training() {
  useSEO({
    title: "Medical Billing Training Program",
    description: "Launch your medical billing career with Apexora's 2-month intensive RCM training program. 6 hands-on modules covering billing, coding, AR management, credentialing, and more. 50+ graduates.",
    keywords: "medical billing training, RCM training program, medical billing course, billing certification, healthcare career training",
    canonical: "/training",
  });

  const [showEnrollment, setShowEnrollment] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Training Program"
        title="Launch Your Career in"
        highlight="Medical Billing"
        subtitle="A 2-month intensive program turning beginners into certified billing professionals — hands-on, practical, and career-ready."
        backgroundImage="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1600&auto=format&fit=crop"
        badge="live"
        stats={[
          { value: "2 Month", label: "Intensive Program" },
          { value: "6+", label: "RCM Modules" },
          { value: "100%", label: "Practical Focus" },
          { value: "Job-Ready", label: "Graduates" },
        ]}
        ctaLabel="Enroll Now"
        ctaHref="#training"
      />
      
      <Reveal>
        <TrainingOverview />
      </Reveal>

      <Reveal id="training">
        <TrainingComponent onEnroll={() => setShowEnrollment(true)} />
      </Reveal>

      <Reveal>
        <TrainingSuccess />
      </Reveal>

      <EnrollmentModal isOpen={showEnrollment} onClose={() => setShowEnrollment(false)} />
    </div>
  );
}
