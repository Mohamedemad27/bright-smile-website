import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const STATS = [
  { key: "doctors", value: 50, suffix: "+" },
  { key: "patients", value: 5000, suffix: "+" },
  { key: "appointments", value: 10000, suffix: "+" },
  { key: "satisfaction", value: 99, suffix: "%" },
] as const;

function useCountUp(target: number, duration = 2000, trigger: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, trigger]);

  return count;
}

function StatItem({ statKey, value, suffix, trigger }: { statKey: string; value: number; suffix: string; trigger: boolean }) {
  const { t } = useTranslation();
  const count = useCountUp(value, 2000, trigger);

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-4xl sm:text-5xl font-bold font-heading text-white">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-sm text-white/70 font-medium">
        {t(`landing.stats.${statKey}`)}
      </span>
    </div>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-16 lg:py-20 bg-gradient-primary relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {STATS.map(({ key, value, suffix }) => (
            <StatItem key={key} statKey={key} value={value} suffix={suffix} trigger={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
