import { useState } from 'react';
import { ChevronRight, PenLine, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGE_ASSETS, ProfileData } from '../data/profileData';
import { OptimizedImage } from './OptimizedImage';

interface AboutSectionProps {
  profile: ProfileData;
  onOpenEditor: (initialTab?: 'identity' | 'credentials' | 'metrics' | 'charts' | 'contact') => void;
}

type CredentialTab = 'qualifications' | 'experience' | 'responsibilities';

export function AboutSection({ profile, onOpenEditor }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<CredentialTab>('qualifications');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-[#F6F8FB] pb-16 pt-14 sm:pb-20 sm:pt-18 lg:pb-22 lg:pt-20 dark:border-slate-800 dark:bg-[#0C1524]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Balanced Editorial Composition: Left Narrative + Dossier / Right Portrait */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Narrative, Vision/Mission, and Highlighted Dossier Panel aligned with Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
                About &amp; Professional Profile
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-medium leading-[1.18] text-[#0A2240] sm:text-4xl dark:text-white">
                {profile.aboutStatement}
              </h2>

              {/* Two-column editorial reading prose */}
              <div className="mt-6 grid grid-cols-1 gap-7 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <p className="text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                  {profile.aboutBiographyLeft}
                </p>
                <p className="text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                  {profile.aboutBiographyRight}
                </p>
              </div>

              {/* Vision & Mission Hairline Grid */}
              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0A2240] dark:text-white">
                    Institutional Vision
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {profile.visionStatement}
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0A2240] dark:text-white">
                    Academic Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {profile.missionStatement}
                  </p>
                </div>
              </div>
            </div>

            {/* Meaningful Lower-Left Composition Filling Space Beside Portrait */}
            <div className="mt-8 grid grid-cols-1 border border-slate-200 bg-white sm:grid-cols-12 dark:border-slate-800 dark:bg-[#101B2E]">
              {/* Highlighted Stewardship Statement & Academic Snapshot */}
              <div className="flex flex-col justify-between border-b border-slate-200 p-6 sm:col-span-6 sm:border-b-0 sm:border-r dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
                    <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Leadership Philosophy</span>
                  </div>
                  <p className="mt-3 font-serif text-base italic leading-relaxed text-[#0A2240] dark:text-slate-100">
                    “Sustained academic distinction grows where structured mentorship, scholarly rigor, and
                    collaborative institutional governance reinforce one another.”
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                    Current Affiliation
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#0A2240] dark:text-slate-200">
                    {profile.institution}
                  </p>
                </div>
              </div>

              {/* Profile Dossier Quick Index */}
              <div className="p-6 sm:col-span-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 dark:border-slate-800">
                  <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Profile Dossier
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenEditor('credentials')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0066B2] hover:underline dark:text-[#60A5FA]"
                  >
                    <PenLine className="h-3 w-3" aria-hidden="true" />
                    <span>Edit Details</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('qualifications');
                      document.getElementById('credentials-ledger')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="flex min-h-[42px] w-full items-center justify-between py-2.5 text-left text-sm font-medium text-[#0A2240] transition-colors hover:text-[#0066B2] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                  >
                    <span>Academic Qualifications</span>
                    <ChevronRight className="h-4 w-4 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('experience');
                      document.getElementById('credentials-ledger')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="flex min-h-[42px] w-full items-center justify-between py-2.5 text-left text-sm font-medium text-[#0A2240] transition-colors hover:text-[#0066B2] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                  >
                    <span>Leadership &amp; Experience</span>
                    <ChevronRight className="h-4 w-4 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('expertise')}
                    className="flex min-h-[42px] w-full items-center justify-between py-2.5 text-left text-sm font-medium text-[#0A2240] transition-colors hover:text-[#0066B2] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                  >
                    <span>Research &amp; Expertise Map</span>
                    <ChevronRight className="h-4 w-4 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('contact')}
                    className="flex min-h-[42px] w-full items-center justify-between py-2.5 text-left text-sm font-medium text-[#0A2240] transition-colors hover:text-[#0066B2] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                  >
                    <span>Office &amp; Correspondence</span>
                    <ChevronRight className="h-4 w-4 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Columns: Full-Height Architectural Blue Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative flex flex-1 flex-col pb-4 pr-4">
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 top-5 left-5 bg-[#0066B2] dark:bg-[#0E4A84]"
              />
              <div className="relative z-10 flex flex-1 flex-col overflow-hidden border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#101B2E]">
                <OptimizedImage
                  src={IMAGE_ASSETS.heroLeader}
                  alt={`Editorial academic portrait of ${profile.fullName}`}
                  fallbackTitle={profile.fullName}
                  className="aspect-[4/5] w-full flex-1"
                  imgClassName="object-top"
                />
                <div className="border-t border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#101B2E]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-serif text-base font-medium text-[#0A2240] dark:text-white">
                        {profile.fullName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {profile.designation}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEditor('identity')}
                      className="shrink-0 text-xs font-medium text-[#0066B2] hover:underline dark:text-[#60A5FA]"
                    >
                      Edit Identity
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lower Structured Credentials Ledger (Compact Vertical Flow) */}
        <div
          id="credentials-ledger"
          className="mt-10 border border-slate-200 bg-white p-6 sm:p-8 lg:mt-12 dark:border-slate-800 dark:bg-[#101B2E]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#0A2240] dark:text-white">
                Credentials &amp; Institutional Responsibilities
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Editable academic record · Click Edit Details above to replace placeholders with verified degrees and tenures
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 dark:bg-[#09111E]">
              {(
                [
                  { id: 'qualifications', label: 'Qualifications' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'responsibilities', label: 'Responsibilities' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#0066B2] text-white dark:bg-[#1D78C1]'
                      : 'text-slate-600 hover:text-[#0A2240] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="mt-6">
            {activeTab === 'qualifications' && (
              <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800">
                {profile.qualifications.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`py-4 md:py-2 ${idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'}`}
                  >
                    <p className="font-mono text-xs text-[#0066B2] tabular-nums dark:text-[#60A5FA]">
                      {item.period}
                    </p>
                    <h4 className="mt-2 font-serif text-lg font-medium text-[#0A2240] dark:text-white">
                      {item.degree}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{item.institution}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800">
                {profile.experienceItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`py-4 md:py-2 ${idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'}`}
                  >
                    <p className="font-mono text-xs text-[#0066B2] tabular-nums dark:text-[#60A5FA]">
                      {item.period}
                    </p>
                    <h4 className="mt-2 font-serif text-lg font-medium text-[#0A2240] dark:text-white">
                      {item.degree}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{item.institution}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'responsibilities' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {profile.responsibilities.map((resp, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-200 bg-[#F6F8FB] p-5 dark:border-slate-800 dark:bg-[#09111E]"
                  >
                    <p className="font-mono text-xs font-medium text-[#0066B2] dark:text-[#60A5FA]">
                      0{idx + 1}. Mandate
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{resp}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
