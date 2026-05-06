import { motion } from "motion/react";
import { Linkedin, Mail, Award, Briefcase, GraduationCap, ArrowUpRight } from "lucide-react";

export const teamMembers = [
  {
    name: "Noor Baig",
    role: "CEO & Founder",
    image: "",
    bio: "Visionary leader driving the mission of Apexora to revolutionize medical billing through innovative solutions and excellence.",
    specialties: ["Strategic Leadership", "Business Development", "Healthcare Innovation"],
    experience: "15+ Years",
    education: "Executive Leadership Certification",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Azhar Ali",
    role: "MB Operations Manager",
    image: "",
    bio: "Expert in managing complex medical billing operations, ensuring accuracy and efficiency at every stage of the revenue cycle.",
    specialties: ["Operations Management", "Workflow Optimization", "Quality Control"],
    experience: "10+ Years",
    education: "MBA in Operations",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Shujad Ali",
    role: "Digital Marketing Expert",
    image: "",
    bio: "Strategist focused on expanding our digital footprint and connecting healthcare providers with our premium billing services.",
    specialties: ["Digital Strategy", "Brand Growth", "Market Analysis"],
    experience: "8+ Years",
    education: "B.S. in Marketing",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Amara Khan",
    role: "Director of Compliance",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&h=500&auto=format&fit=crop",
    bio: "Ensuring every practice follows the highest standards of HIPAA and industry regulations with zero-compromise accuracy.",
    specialties: ["HIPAA Compliance", "Regulatory Audits", "Risk Management"],
    experience: "12+ Years",
    education: "Master of Health Administration",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Zain Ahmed",
    role: "Senior Revenue Analyst",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&h=500&auto=format&fit=crop",
    bio: "Specializing in identifying revenue leakages and optimizing reimbursement cycles for multi-specialty practices.",
    specialties: ["Data Analytics", "Revenue Recovery", "Financial Reporting"],
    experience: "10+ Years",
    education: "B.S. in Data Science",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Sara K.",
    role: "Medical Biller",
    image: "",
    bio: "A graduate of Apexora's 2-month intensive program, Sara joined the team after mastering HIPAA compliance and payer rules — impressing her first employer on day one.",
    specialties: ["Medical Billing", "HIPAA Compliance", "Claim Submission"],
    experience: "2+ Years",
    education: "Apexora Certified — RCM Program",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Ahmed R.",
    role: "RCM Specialist",
    image: "",
    bio: "Career-switcher turned RCM expert. Ahmed completed the 8-week program and within months was confidently handling claims, denials, and AR management for a multi-specialty clinic.",
    specialties: ["AR Management", "Denial Management", "Claims Processing"],
    experience: "2+ Years",
    education: "Apexora Certified — RCM Program",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
  {
    name: "Maria T.",
    role: "Billing Coordinator",
    image: "",
    bio: "Maria transitioned from a non-healthcare background and became a billing coordinator in just 8 weeks — proof that with the right training, career transformation is absolutely possible.",
    specialties: ["Billing Coordination", "Patient Support", "Eligibility Verification"],
    experience: "1+ Years",
    education: "Apexora Certified — RCM Program",
    linkedin: "#",
    email: "info@apexoramedicalbilling.com",
  },
];

interface TeamProps {
  onSelectMember: (member: typeof teamMembers[0]) => void;
}

export default function Team({ onSelectMember }: TeamProps) {
  return (
    <section id="team" className="py-24 bg-white relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-3 block">
            Our Team
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-secondary leading-[1.1] tracking-tight mb-5">
            The Experts Behind <span className="text-primary">Your Success</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-12 h-0.5 bg-primary rounded-full mb-5 origin-left"
          />
          <p className="text-muted text-base leading-relaxed">
            Meet the dedicated professionals who work tirelessly to optimize your revenue cycle and ensure your practice's financial health.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
              onClick={() => onSelectMember(member)}
            >
              {/* Photo / Avatar */}
              <div className="relative mb-4 overflow-hidden rounded-2xl aspect-[4/5] bg-surface border border-border shadow-sm group-hover:shadow-lg transition-shadow duration-300">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-secondary relative overflow-hidden">
                    {/* Subtle dot grid on dark card */}
                    <div
                      className="absolute inset-0 opacity-[0.06]"
                      style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "18px 18px" }}
                    />
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-3 text-2xl font-extrabold text-white shadow-xl shadow-primary/30 relative z-10">
                      {member.name.charAt(0)}
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-primary relative z-10">
                      Team Member
                    </span>
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.14em] rounded-full">
                    View Bio
                    <ArrowUpRight size={11} />
                  </span>
                </div>

                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info */}
              <div>
                <h4 className="font-bold text-secondary text-[15px] group-hover:text-primary transition-colors duration-200 leading-snug mb-0.5">
                  {member.name}
                </h4>
                <p className="text-[11px] text-muted font-semibold uppercase tracking-[0.12em]">
                  {member.role}
                </p>

                {/* Social links */}
                <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={member.linkedin}
                    onClick={(e) => e.stopPropagation()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 bg-surface border border-border rounded-lg flex items-center justify-center text-muted hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                  >
                    <Linkedin size={12} />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="w-7 h-7 bg-surface border border-border rounded-lg flex items-center justify-center text-muted hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                  >
                    <Mail size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
