import { useSEO } from "../hooks/useSEO";
import AboutComponent from "../components/About";
import Team, { teamMembers } from "../components/Team";
import Reveal from "../components/Reveal";
import PageHeader from "../components/PageHeader";
import RecruitmentAdvantages from "../components/RecruitmentAdvantages";
import EmpowerSection from "../components/EmpowerSection";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Linkedin, Mail, Award, Briefcase, GraduationCap } from "lucide-react";

export default function About() {
  useSEO({
    title: "About Us",
    description: "Learn about Apexora Medical Billing — a trusted RCM partner for healthcare providers across 20+ states. Meet our certified team and discover our mission to maximize your revenue cycle.",
    keywords: "about Apexora, medical billing company, RCM team, certified medical billers, healthcare billing experts",
    canonical: "/about",
  });

  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="About Apexora"
        title="Trusted Partners in"
        highlight="Healthcare RCM"
        subtitle="Dedicated to excellence in healthcare financial management — empowering providers to focus on care, not administration."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
        badge="live"
        stats={[
          { value: "10+", label: "States Served" },
          { value: "75+", label: "Specialties" },
          { value: "24/7", label: "Expert Support" },
          { value: "HIPAA", label: "Compliant" },
        ]}
        ctaLabel="Meet the Team"
        ctaHref="#team"
      />
      
      <Reveal id="about">
        <div className="bg-white">
          <AboutComponent onShowTeam={() => {}} />
        </div>
      </Reveal>

      <Reveal id="empower">
        <div className="bg-white">
          <EmpowerSection />
        </div>
      </Reveal>

      <Reveal id="advantages">
        <div className="bg-white">
          <RecruitmentAdvantages />
        </div>
      </Reveal>
      
      <div id="team" className="bg-secondary/5">
        <Team onSelectMember={(member) => setSelectedMember(member)} />
      </div>

      {/* Team Member Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="absolute inset-0 bg-secondary/95 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-30 p-2 bg-white/90 md:bg-secondary/5 hover:bg-white md:hover:bg-secondary/10 backdrop-blur-md rounded-full text-secondary shadow-lg transition-all"
              >
                <X size={18} className="md:w-5 md:h-5" />
              </button>

              <div className="w-full md:w-[35%] h-[180px] sm:h-[220px] md:h-auto relative shrink-0">
                {selectedMember.image ? (
                  <img 
                    src={selectedMember.image} 
                    alt={selectedMember.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-secondary text-white p-8 text-center">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4 text-3xl font-bold shadow-xl shadow-primary/20">
                      {selectedMember.name.charAt(0)}
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent md:hidden" />
                <div className="absolute bottom-4 left-4 text-white md:hidden">
                  <h4 className="text-lg font-bold">{selectedMember.name}</h4>
                  <p className="text-primary font-bold uppercase tracking-widest text-[9px]">{selectedMember.role}</p>
                </div>
              </div>

              <div className="w-full md:w-[65%] p-5 md:p-10 overflow-y-auto">
                <div className="hidden md:block mb-6">
                  <h4 className="text-2xl font-bold text-secondary mb-1">{selectedMember.name}</h4>
                  <p className="text-primary font-bold uppercase tracking-widest text-[10px]">{selectedMember.role}</p>
                </div>
                
                <div className="prose prose-secondary max-w-none mb-5 md:mb-6">
                  <p className="text-xs md:text-sm text-secondary/60 leading-relaxed italic border-l-4 border-primary/20 pl-4">
                    "{selectedMember.bio}"
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-primary/5 rounded-lg flex items-center justify-center text-primary shrink-0">
                        <Award size={14} />
                      </div>
                      <div>
                        <div className="text-[8px] font-bold text-secondary/40 uppercase tracking-widest mb-0.5">Experience</div>
                        <div className="text-[10px] font-bold text-secondary">{selectedMember.experience}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-primary/5 rounded-lg flex items-center justify-center text-primary shrink-0">
                        <GraduationCap size={14} />
                      </div>
                      <div>
                        <div className="text-[8px] font-bold text-secondary/40 uppercase tracking-widest mb-0.5">Education</div>
                        <div className="text-[10px] font-bold text-secondary">{selectedMember.education}</div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-primary/5 rounded-lg flex items-center justify-center text-primary shrink-0">
                        <Briefcase size={14} />
                      </div>
                      <div>
                        <div className="text-[8px] font-bold text-secondary/40 uppercase tracking-widest mb-0.5">Expertise</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedMember.specialties.map((s, idx) => (
                            <span key={idx} className="text-[7px] font-bold px-1.5 py-0.5 bg-secondary/5 text-secondary/60 rounded-md">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-5 border-t border-secondary/10">
                  <span className="text-[8px] font-bold text-secondary/40 uppercase tracking-widest">Connect:</span>
                  <div className="flex gap-3">
                    <a href={selectedMember.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-secondary/5 rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-sm">
                      <Linkedin size={14} />
                    </a>
                    <a href={`mailto:${selectedMember.email}`} className="w-8 h-8 bg-secondary/5 rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-sm">
                      <Mail size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
