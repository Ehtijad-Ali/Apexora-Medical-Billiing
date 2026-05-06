import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { CheckCircle2, MapPin, Stethoscope, UserCheck } from "lucide-react";

const stats = [
  {
    label: "Claim Acceptance Rate",
    value: 99.9,
    suffix: "%",
    icon: CheckCircle2,
    iconClass: "bg-primary/8 text-primary",
    desc: "Industry-leading clean claim submission",
  },
  {
    label: "States Covered",
    value: 20,
    suffix: "+",
    icon: MapPin,
    iconClass: "bg-accent/10 text-accent",
    desc: "Nationwide coverage across the US",
  },
  {
    label: "Specialties Served",
    value: 75,
    suffix: "+",
    icon: Stethoscope,
    iconClass: "bg-green-50 text-green-600",
    desc: "From primary care to complex subspecialties",
  },
  {
    label: "Certified Coders",
    value: 10,
    suffix: "+",
    icon: UserCheck,
    iconClass: "bg-primary/8 text-primary",
    desc: "CPC & CCS credentialed billing experts",
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count % 1 === 0 ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-14 bg-white border-y border-border relative overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#0d1b3e 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface/0 via-surface/60 to-surface/0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                {/* Left accent bar */}
                <div className="absolute left-0 top-0 w-[3px] h-0 bg-primary rounded-r-full group-hover:h-full transition-all duration-500" />

                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${stat.iconClass}`}>
                  <Icon size={18} />
                </div>

                {/* Number */}
                <div className="text-3xl lg:text-4xl font-extrabold text-secondary tabular-nums mb-1 leading-none">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <div className="text-xs font-bold text-secondary/70 uppercase tracking-[0.14em] mb-2">
                  {stat.label}
                </div>

                {/* Desc */}
                <p className="text-[11px] text-muted leading-relaxed">
                  {stat.desc}
                </p>

                {/* Bottom accent line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/40 via-primary to-primary/40 origin-left"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
