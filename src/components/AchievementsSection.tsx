import { useEffect, useRef, useState } from 'react';
import { PenLine } from 'lucide-react';
import { motion } from 'motion/react';
import { MetricItem } from '../data/profileData';

interface AchievementsSectionProps {
  metrics: MetricItem[];
  onOpenMetricsEditor: () => void;
}

function AnimatedSerifCounter({ target, suffix }: { target: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    setHasAnimated(false);
    setDisplay(0);
  }, [target]);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplay(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(target);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function AchievementsSection({ metrics, onOpenMetricsEditor }: AchievementsSectionProps) {
  const verifiedCount = metrics.filter((m) => m.value !== null).length;

  return (
    <section
      id="achievements"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 lg:py-28 dark:border-slate-800 dark:bg-[#09111E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
              Achievements &amp; Key Indicators
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-medium leading-[1.2] text-[#0A2240] sm:text-4xl dark:text-white">
              Verified Institutional Metrics &amp; Scholarly Milestones.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {verifiedCount === 0
                ? 'Placeholders active · Zero fabricated figures'
                : `${verifiedCount} of ${metrics.length} verified metrics configured`}
            </span>
            <button
              type="button"
              onClick={onOpenMetricsEditor}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#0066B2] bg-white px-4 py-2 text-xs font-semibold text-[#0066B2] transition-colors hover:bg-[#0066B2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B2] dark:border-[#60A5FA] dark:bg-[#101B2E] dark:text-[#60A5FA] dark:hover:bg-[#1D78C1] dark:hover:text-white"
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enter Verified Metrics</span>
            </button>
          </div>
        </div>

        {/* Richmount-Inspired Crisp Serif Statistics Grid */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-slate-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
          {metrics.map((metric, index) => {
            const hasValue = metric.value !== null && !Number.isNaN(metric.value);
            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between border-r border-b border-slate-200 bg-white p-8 transition-colors hover:bg-[#F6F8FB] dark:border-slate-800 dark:bg-[#09111E] dark:hover:bg-[#101B2E]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums">0{index + 1}</span>
                    <span>{hasValue ? 'Verified Entry' : metric.placeholderHint}</span>
                  </div>

                  {/* Large Editorial Serif Numeral (or Honest Unfabricated Placeholder) */}
                  <div className="mt-6 font-serif text-4xl font-medium tracking-tight text-[#0A2240] sm:text-5xl dark:text-white">
                    {hasValue ? (
                      <AnimatedSerifCounter target={metric.value as number} suffix={metric.suffix} />
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenMetricsEditor}
                        className="text-left text-slate-300 transition-colors hover:text-[#0066B2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B2] dark:text-slate-600 dark:hover:text-[#60A5FA]"
                        title="Click to enter verified statistic"
                      >
                        —
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  <h3 className="font-sans text-sm font-semibold text-[#0A2240] dark:text-slate-100">
                    {metric.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {hasValue ? metric.contextNote : `${metric.contextNote} (Editable Placeholder)`}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
