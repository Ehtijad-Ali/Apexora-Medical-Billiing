import { motion } from "motion/react";
import React from "react";

export default function RecruitmentAdvantages() {
  const points = [
    {
      number: "1",
       title: "Speed and Scalability",
      description: "At Apexora, we deliver customized billing solutions that cater to diverse business needs and policies, enabling healthcare providers to scale efficiently and effectively without administrative bottlenecks."
    },
    {
      number: "2",
      title: "Global Reach",
      description: "Our offshore billing services expand your operational horizons, allowing you to leverage high-performing teams and skilled specialists from around the globe to ensure 24/7 productivity."
    },
    {
      number: "3",
      title: "Water-tight Compliance",
      description: "Our billing processes are meticulously designed to align with both your internal business policies and the most stringent international healthcare regulations, including full HIPAA compliance."
    },
    {
      number: "4",
      title: "Strengthened Brand Reputation",
      description: "Our comprehensive RCM services enhance your professional brand by ensuring transparent communication, accurate billing, and flawless financial management for your patients."
    }
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-20"
        >
          <span className="section-eyebrow">Why Apexora</span>
          <h2 className="section-title mt-3 mb-5">Strategic Advantages</h2>
          <p className="section-subtitle">
            Empowering your practice with cutting-edge solutions designed for scalability, compliance, and growth.
          </p>
        </motion.div>

        <div className="relative">
          {/* Team Image Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-[-60px] md:mb-[-100px] relative z-20"
          >
            <div className="max-w-5xl w-full">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop" 
                alt="Our Global Team" 
                className="w-full h-auto object-cover rounded-t-[3rem]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Content Card */}
          <div className="bg-white rounded-[3rem] shadow-2xl shadow-primary/5 p-10 md:p-20 relative z-10 pt-20 md:pt-32">
            <div className="grid md:grid-cols-2 gap-6">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="group relative flex gap-5 p-7 rounded-2xl border border-transparent hover:border-border hover:shadow-md bg-transparent hover:bg-surface transition-all duration-300 cursor-default"
                >
                  {/* Accent left bar on hover */}
                  <div className="absolute left-0 top-6 bottom-6 w-0.5 rounded-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

                  {/* Number */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/8 group-hover:bg-primary transition-colors duration-300 flex items-center justify-center">
                    <span className="text-sm font-extrabold text-primary group-hover:text-white transition-colors duration-300 leading-none">
                      {point.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-secondary group-hover:text-primary transition-colors duration-300 tracking-tight">
                      {point.title}
                    </h3>
                    <p className="text-muted leading-relaxed text-sm">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
