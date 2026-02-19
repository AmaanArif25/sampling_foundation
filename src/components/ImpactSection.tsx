import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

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
  {
    label: "Communities Served",
    value: 150,
    suffix: "+",
    note: "Across multiple states",
    symbol: "◈",
  },
  {
    label: "Skill Programs",
    value: 85,
    suffix: "+",
    note: "Vocational & digital training",
    symbol: "◉",
  },
  {
    label: "Learning Initiatives",
    value: 200,
    suffix: "+",
    note: "Educational interventions",
    symbol: "◎",
  },
];

const ImpactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="impact"
      className="section-padding bg-gradient-to-br from-primary to-deep-blue text-primary-foreground overflow-hidden"
    >
      <div ref={ref} className="max-w-5xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-primary-foreground/50">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Transforming Lives<br />
              <span className="text-secondary">Across Communities</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/50 max-w-xs text-sm leading-relaxed md:text-right"
          >
            Our programs are creating measurable change in the lives of thousands.
          </motion.p>
        </div>

        {/* Divider */}
        <div className="h-px bg-primary-foreground/10 mb-16" />

        {/* Metrics */}
        <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-primary-foreground/10">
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
      className="flex flex-col gap-3 px-0 md:px-10 py-8 md:py-0 first:pl-0 last:pr-0"
    >
      <span className="text-2xl text-secondary/60 font-light">{metric.symbol}</span>
      <p className="text-5xl sm:text-6xl font-extrabold tabular-nums tracking-tight leading-none">
        {count}
        <span className="text-secondary">{metric.suffix}</span>
      </p>
      <div>
        <p className="text-base font-semibold text-primary-foreground/90">{metric.label}</p>
        <p className="text-xs text-primary-foreground/40 mt-0.5">{metric.note}</p>
      </div>
    </motion.div>
  );
}

export default ImpactSection;
