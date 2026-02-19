import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function useCounter(end: number, inView: boolean, duration = 2200) {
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
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-4 md:px-8 overflow-hidden"
      style={{ background: "hsl(var(--foreground))" }}
    >
      {/* Animated gradient blobs */}
      <motion.div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-[0.07] blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: "hsl(var(--secondary))", y: y1 }}
      />
      <motion.div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-[0.08] blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ background: "hsl(var(--primary))", y: y2 }}
      />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--background)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--background)) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <motion.div style={{ opacity }} className="relative max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: "hsl(var(--background) / 0.4)" }}>
              Our Impact
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight"
              style={{ color: "hsl(var(--background))" }}>
              Transforming Lives<br />
              <span style={{ color: "hsl(var(--secondary))" }}>Across Communities</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-xs text-sm leading-relaxed md:text-right"
            style={{ color: "hsl(var(--background) / 0.45)" }}
          >
            Our programs are creating measurable change in the lives of thousands.
          </motion.p>
        </div>

        {/* Thin rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="origin-left h-px mb-16"
          style={{ background: "hsl(var(--background) / 0.1)" }}
        />

        {/* Metrics */}
        <div className="grid md:grid-cols-3 gap-0">
          {metrics.map((m) => (
            <Counter key={m.label} metric={m} inView={inView} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

function Counter({
  metric,
  inView,
}: {
  metric: (typeof metrics)[number];
  inView: boolean;
}) {
  const count = useCounter(metric.value, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: metric.index * 0.18, duration: 0.7 }}
      className="group relative flex flex-col gap-4 px-0 md:px-10 py-10 md:py-0
        first:pl-0 last:pr-0
        border-b md:border-b-0 md:border-r last:border-0"
      style={{ borderColor: "hsl(var(--background) / 0.08)" }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, hsl(var(--secondary) / 0.06) 0%, transparent 70%)" }}
      />

      {/* Number */}
      <motion.p
        className="text-6xl sm:text-7xl md:text-8xl font-black tabular-nums tracking-tight leading-none"
        style={{ color: "hsl(var(--background))" }}
      >
        {count}
        <motion.span
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ color: "hsl(var(--secondary))" }}
        >
          {metric.suffix}
        </motion.span>
      </motion.p>

      {/* Label */}
      <div>
        <p className="text-sm font-bold tracking-wide"
          style={{ color: "hsl(var(--background) / 0.85)" }}>
          {metric.label}
        </p>
        <p className="text-xs mt-1"
          style={{ color: "hsl(var(--background) / 0.35)" }}>
          {metric.note}
        </p>
      </div>

      {/* Animated progress bar */}
      <div className="h-px w-full overflow-hidden rounded-full"
        style={{ background: "hsl(var(--background) / 0.08)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "hsl(var(--secondary))" }}
          initial={{ width: "0%" }}
          whileInView={{ width: `${(metric.value / 250) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: metric.index * 0.18 + 0.3, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default ImpactSection;
