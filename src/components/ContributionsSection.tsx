import { useState } from 'react';
import { ArrowUpRight, ChevronRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { InitiativeItem } from '../data/profileData';
import { OptimizedImage } from './OptimizedImage';

interface ContributionsSectionProps {
  initiatives: InitiativeItem[];
}

export function ContributionsSection({ initiatives }: ContributionsSectionProps) {
  const [filter, setFilter] = useState<'All' | 'Research' | 'Academic' | 'Incubation'>('All');
  const [selectedInitiative, setSelectedInitiative] = useState<InitiativeItem | null>(null);

  const featuredVisualInitiatives = initiatives.filter((item) => Boolean(item.image));
  const filteredTimeline =
    filter === 'All' ? initiatives : initiatives.filter((item) => item.category === filter);

  return (
    <section id="contributions" className="border-b border-slate-200 dark:border-slate-800">
      {/* Upper Deep Academic Blue Visual Showcase Band (Inspired by Richmount "Our Program") */}
      <div className="bg-[#0066B2] py-20 text-white sm:py-24 dark:bg-[#0A2240]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-100 uppercase">
                Academic Contributions &amp; Initiatives
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.18] text-white sm:text-4xl">
                Highlighted Programs, Laboratories &amp; Mentorship Initiatives.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-blue-100">
              Select any initiative showcase below to read the full institutional overview and editable program record.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredVisualInitiatives.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedInitiative(item)}
                    className="block w-full overflow-hidden border border-white/20 bg-[#074A83] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <OptimizedImage
                      src={item.image || ''}
                      alt={item.imageAlt || item.title}
                      fallbackTitle={item.title}
                      className="aspect-[4/3] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="mt-4 flex items-center gap-2 text-xs text-blue-200">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">{item.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedInitiative(item)}
                  className="mt-5 inline-flex min-h-[40px] items-center justify-between border-t border-white/20 pt-3 text-xs font-semibold tracking-wide text-white transition-colors hover:text-blue-200"
                >
                  <span>Inspect Initiative Brief</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Filterable Editorial Timeline */}
      <div className="bg-[#F6F8FB] py-20 sm:py-24 dark:bg-[#0C1524]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#0A2240] sm:text-3xl dark:text-white">
                Chronological Initiatives &amp; Program Archive
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Filter institutional contributions by domain category
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#101B2E]">
              {(['All', 'Research', 'Academic', 'Incubation'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    filter === cat
                      ? 'bg-[#0066B2] text-white dark:bg-[#1D78C1]'
                      : 'text-slate-600 hover:text-[#0A2240] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-slate-200 border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {filteredTimeline.map((item, idx) => (
              <div
                key={item.id}
                className="grid grid-cols-1 items-start gap-4 py-7 sm:grid-cols-12 sm:gap-8"
              >
                <div className="flex items-baseline gap-3 sm:col-span-3">
                  <span className="font-mono text-xs text-[#0066B2] tabular-nums dark:text-[#60A5FA]">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {item.period}
                  </span>
                </div>

                <div className="sm:col-span-6">
                  <p className="text-xs font-medium text-[#0066B2] dark:text-[#60A5FA]">{item.category}</p>
                  <h4 className="mt-1 font-serif text-xl font-medium text-[#0A2240] dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="flex sm:col-span-3 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedInitiative(item)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A2240] transition-colors hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
                  >
                    <span>View Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Initiative Inspection Modal */}
      {selectedInitiative && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiative-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedInitiative(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700 dark:bg-[#101B2E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#0066B2] dark:text-[#60A5FA]">
                  <span>{selectedInitiative.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedInitiative.period}</span>
                </div>
                <h3
                  id="initiative-modal-title"
                  className="mt-2 font-serif text-2xl font-medium text-[#0A2240] dark:text-white"
                >
                  {selectedInitiative.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedInitiative(null)}
                aria-label="Close initiative detail"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 text-slate-600 hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {selectedInitiative.image && (
              <div className="mt-6 overflow-hidden border border-slate-200 dark:border-slate-800">
                <OptimizedImage
                  src={selectedInitiative.image}
                  alt={selectedInitiative.imageAlt || selectedInitiative.title}
                  fallbackTitle={selectedInitiative.title}
                  className="aspect-[4/3] w-full"
                />
              </div>
            )}

            <p className="mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {selectedInitiative.summary}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Editable program record · Replace placeholder text with verified institutional documentation when finalizing profile content.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
