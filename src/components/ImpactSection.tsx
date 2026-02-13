import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { MapPin, GraduationCap, Lightbulb } from "lucide-react";

function useCounter(end: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(id);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(id);
  }, [end, inView, duration]);
  return count;
}

const metrics = [
  { icon: MapPin, label: "Communities Served", value: 150 },
  { icon: GraduationCap, label: "Skill Programs", value: 85 },
  { icon: Lightbulb, label: "Learning Initiatives", value: 200 },
];

const ImpactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="impact"
      className="section-padding bg-gradient-to-br from-primary to-deep-blue text-primary-foreground"
    >
      <div ref={ref} className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-widest mb-3 text-primary-foreground/70"
        >
          Our Impact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Transforming Lives Across Communities
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-primary-foreground/70 max-w-lg mx-auto mb-14"
        >
          Our programs are creating measurable change in the lives of thousands.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((m, i) => (
            <Counter key={m.label} metric={m} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

function Counter({
  metric,
  index,
  inView,
}: {
  metric: (typeof metrics)[number];
  index: number;
  inView: boolean;
}) {
  const count = useCounter(metric.value, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="flex flex-col items-center gap-4"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary-foreground/10 flex items-center justify-center">
        <metric.icon className="w-7 h-7" />
      </div>
      <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums">{count}+</p>
      <p className="text-sm font-medium text-primary-foreground/70">{metric.label}</p>
    </motion.div>
  );
}

export default ImpactSection;
