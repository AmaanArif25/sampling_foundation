import { motion, useInView, useScroll, useTransform } from "framer-motion";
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
    index: 0,
  },
  {
    label: "Skill Programs",
    value: 85,
    suffix: "+",
    note: "Vocational & digital training",
    index: 1,
  },
  {
    label: "Learning Initiatives",
    value: 200,
    suffix: "+",
    note: "Educational interventions",
    index: 2,
  },
];

const ImpactSection = () => {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(ref, { once: true });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgX = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative section-padding overflow-hidden bg-foreground text-background"
    >
      {/* Subtle moving grain texture overlay */}
      <motion.div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          x: bgX,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 40px, hsl(var(--primary-foreground)/0.6) 40px, hsl(var(--primary-foreground)/0.6) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, hsl(var(--primary-foreground)/0.6) 40px, hsl(var(--primary-foreground)/0.6) 41px)",
        }}
      />

      <div ref={ref} className="relative max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Our Impact
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-background">
              Transforming Lives<br />
              <span className="text-secondary">Across Communities</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-background/40 max-w-xs text-sm leading-relaxed md:text-right"
          >
            Our programs are creating measurable change in the lives of thousands.
          </motion.p>
        </div>

        {/* Metrics — stacked horizontal rows */}
        <div ref={ref} className="flex flex-col divide-y divide-background/10">
          {metrics.map((m) => (
            <MetricRow key={m.label} metric={m} inView={inView} />
          ))}
        </div>

        {/* Bottom line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mt-0 h-px bg-background/10 origin-left"
        />
      </div>
    </section>
  );
};

function MetricRow({
  metric,
  inView,
}: {
  metric: (typeof metrics)[number];
  inView: boolean;
}) {
  const count = useCounter(metric.value, inView, 1800);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: metric.index * 0.12, ease: "easeOut" }}
      className="group relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-8 md:py-10 cursor-default"
    >
      {/* Hover sweep */}
      <motion.div
        className="absolute inset-0 bg-background/[0.04] origin-left pointer-events-none"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />

      {/* Left — index + label */}
      <div className="flex items-center gap-6 md:gap-10 min-w-0">
        <span className="text-[10px] font-mono text-background/20 group-hover:text-primary/60 transition-colors duration-300 tabular-nums w-5 shrink-0">
          {String(metric.index + 1).padStart(2, "0")}
        </span>
        <div>
          <p className="text-base font-semibold text-background/90 group-hover:text-background transition-colors duration-300 tracking-wide">
            {metric.label}
          </p>
          <p className="text-xs text-background/35 mt-0.5 group-hover:text-background/50 transition-colors duration-300">
            {metric.note}
          </p>
        </div>
      </div>

      {/* Right — animated number */}
      <div className="flex items-baseline gap-1 pl-11 md:pl-0">
        <motion.span
          className="text-5xl md:text-6xl font-extrabold tabular-nums tracking-tight leading-none text-background"
          key={inView ? "counting" : "idle"}
        >
          {count}
        </motion.span>
        <span className="text-3xl md:text-4xl font-extrabold text-secondary leading-none">
          {metric.suffix}
        </span>
      </div>
    </motion.div>
  );
}

export default ImpactSection;
