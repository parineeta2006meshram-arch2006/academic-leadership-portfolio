import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Compass,
  FlaskConical,
  GraduationCap,
  Handshake,
  Lightbulb,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LEADERSHIP_PILLARS } from '../data/profileData';

const PILLAR_ICONS: Record<string, typeof Award> = {
  excellence: Award,
  innovation: Lightbulb,
  research: FlaskConical,
  'student-dev': GraduationCap,
  'institutional-growth': Building2,
  collaboration: Handshake,
};

export function LeadershipSection() {
  const [selectedId, setSelectedId] = useState<string>(LEADERSHIP_PILLARS[0].id);
  const activeIndex = LEADERSHIP_PILLARS.findIndex((p) => p.id === selectedId);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const activePillar = LEADERSHIP_PILLARS[safeIndex];
  const ActiveIcon = PILLAR_ICONS[activePillar.id] ?? Compass;

  const handleStep = (delta: number) => {
    const nextIdx = (safeIndex + delta + LEADERSHIP_PILLARS.length) % LEADERSHIP_PILLARS.length;
    setSelectedId(LEADERSHIP_PILLARS[nextIdx].id);
  };

  return (
    <section
      id="leadership"
      className="relative overflow-hidden border-b border-[#004E8A] bg-[#0066B2] py-20 text-white sm:py-24 lg:py-28 dark:border-slate-800 dark:bg-[#0A2240]"
    >
      {/* Subtle Architectural Blueprint Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/20 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-blue-100 uppercase">
              Leadership &amp; Vision
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.16] text-white sm:text-4xl lg:text-[2.75rem]">
              Strategic Architecture for Academic Excellence &amp; Institutional Stewardship.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
              Explore the six interconnected pillars defining academic governance, faculty research culture,
              mentorship, and long-horizon institutional development.
            </p>
          </div>
        </div>

        {/* Main Layered Composition: Left 2x3 Interactive Matrix + Right Elevated Monograph Card */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Columns: 2x3 Architectural Pillar Grid + Strategic Axis Indicator */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div
              role="tablist"
              aria-label="Leadership Pillars"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {LEADERSHIP_PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                const Icon = PILLAR_ICONS[pillar.id] ?? Compass;

                return (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(pillar.id)}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative flex flex-col justify-between border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'border-white bg-white text-[#0A2240] shadow-[0_18px_36px_-12px_rgba(4,18,38,0.45)] dark:border-[#60A5FA] dark:bg-[#15589E] dark:text-white'
                        : 'border-white/20 bg-[#074A83]/55 text-white hover:border-white/50 hover:bg-[#074A83]/85 dark:border-slate-700 dark:bg-[#0E2B4E]/80 dark:hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                          isSelected
                            ? 'border-[#0066B2]/20 bg-[#0066B2] text-white dark:border-white/25 dark:bg-[#0A2240]'
                            : 'border-white/20 bg-white/10 text-blue-100 group-hover:bg-white/15'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#0066B2] dark:text-blue-100' : 'text-blue-200/80'
                        }`}
                      >
                        {pillar.index}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3
                        className={`font-serif text-lg font-medium leading-snug ${
                          isSelected ? 'text-[#0A2240] dark:text-white' : 'text-white'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                          isSelected ? 'text-slate-600 dark:text-blue-100' : 'text-blue-100/80'
                        }`}
                      >
                        {pillar.outcomeFocus}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Strategic Continuity Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-white/20 bg-[#074A83]/45 px-5 py-4 dark:border-slate-700 dark:bg-[#081930]/75">
              <div className="flex items-center gap-3 text-xs text-blue-100">
                <Compass className="h-4 w-4 text-blue-200" aria-hidden="true" />
                <span>Strategic Continuum:</span>
                <span className="font-medium text-white">Pedagogy · Discovery · Governance</span>
              </div>

              <div className="flex items-center gap-1.5" aria-hidden="true">
                {LEADERSHIP_PILLARS.map((p) => (
                  <span
                    key={p.id}
                    className={`h-1.5 transition-all duration-200 ${
                      p.id === activePillar.id ? 'w-6 bg-white' : 'w-2 bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Layered Offset Monograph Stage */}
          <div className="relative flex flex-col pb-4 pr-4 lg:col-span-6">
            {/* Architectural Offset Backdrop Layer */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-0 top-5 left-5 border border-white/20 bg-[#053563] dark:border-slate-700 dark:bg-[#051121]"
            />

            {/* Elevated Crisp Contrast Monograph Card */}
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              role="tabpanel"
              className="relative z-10 flex h-full flex-col justify-between border border-slate-200 bg-white p-7 text-[#0A2240] shadow-xl sm:p-10 dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
            >
              <div>
                {/* Top Metadata Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#0066B2] text-white dark:bg-[#1D78C1]">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
                        Pillar {activePillar.index} of 06
                      </p>
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {activePillar.title}
                      </p>
                    </div>
                  </div>

                  {/* Step Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous leadership pillar"
                      className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-600 transition-colors hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:text-slate-300 dark:hover:border-[#60A5FA]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next leadership pillar"
                      className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-600 transition-colors hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:text-slate-300 dark:hover:border-[#60A5FA]"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-7 font-serif text-2xl font-semibold leading-snug text-[#0A2240] sm:text-3xl dark:text-white">
                  {activePillar.headline}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {activePillar.summary}
                </p>

                <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Guiding Operational Principles
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {activePillar.principles.map((principle, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3.5 text-sm leading-relaxed text-[#0A2240] dark:text-slate-200"
                      >
                        <span className="mt-0.5 font-mono text-xs font-semibold text-[#0066B2] tabular-nums dark:text-[#60A5FA]">
                          0{idx + 1}
                        </span>
                        <span>{principle}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs dark:border-slate-800">
                <span className="font-medium text-slate-500 dark:text-slate-400">Institutional Focus</span>
                <span className="font-semibold text-[#0066B2] dark:text-[#60A5FA]">
                  {activePillar.outcomeFocus}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
