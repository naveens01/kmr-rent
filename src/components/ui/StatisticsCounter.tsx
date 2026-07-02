"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatisticsCounterProps {
  stats: StatItem[];
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  const display = value >= 1000000
    ? `${(count / 1000000).toFixed(count >= 1000000 ? 0 : 1)}M`
    : count >= 1000
    ? `${(count / 1000).toFixed(0)}K`
    : count.toString();

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export default function StatisticsCounter({ stats }: StatisticsCounterProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="text-center"
        >
          <p className="text-4xl md:text-5xl font-bold text-gold mb-2">
            <Counter value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="text-white/70 text-sm font-medium">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
