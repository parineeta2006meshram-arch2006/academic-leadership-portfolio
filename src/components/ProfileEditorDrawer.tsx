import { useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import { ProfileData } from '../data/profileData';

export type EditorTab = 'identity' | 'credentials' | 'metrics' | 'charts' | 'contact';

interface ProfileEditorDrawerProps {
  isOpen: boolean;
  initialTab: EditorTab;
  profile: ProfileData;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export function ProfileEditorDrawer({
  isOpen,
  initialTab,
  profile,
  onClose,
  onSave,
  onReset,
}: ProfileEditorDrawerProps) {
  const [tab, setTab] = useState<EditorTab>(initialTab);
  const [draft, setDraft] = useState<ProfileData>(profile);

  if (!isOpen) return null;

  const parseOptionalInt = (raw: string): number | null => {
    const trimmed = raw.trim();
    if (trimmed === '') return null;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) && parsed >= 0 ? Math.round(parsed) : null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize Academic Profile Data"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#09111E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 className="font-serif text-xl font-medium text-[#0A2240] dark:text-white">
              Customize Profile &amp; Verified Records
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Changes save locally in your browser and update every section live.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-10 w-10 items-center justify-center border border-slate-200 text-slate-600 hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:text-slate-300"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-[#F6F8FB] px-6 dark:border-slate-800 dark:bg-[#101B2E]">
          {(
            [
              { id: 'identity', label: 'Identity' },
              { id: 'credentials', label: 'Credentials' },
              { id: 'metrics', label: 'Metrics' },
              { id: 'charts', label: 'Chart Data' },
              { id: 'contact', label: 'Contact' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`border-b-2 px-3.5 py-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                tab === item.id
                  ? 'border-[#0066B2] text-[#0066B2] dark:border-[#60A5FA] dark:text-[#60A5FA]'
                  : 'border-transparent text-slate-600 hover:text-[#0A2240] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'identity' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                    Initials
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={draft.initials}
                    onChange={(e) => setDraft({ ...draft, initials: e.target.value })}
                    className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Academic Designation
                </label>
                <input
                  type="text"
                  value={draft.designation}
                  onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Institutional Affiliation
                </label>
                <input
                  type="text"
                  value={draft.institution}
                  onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Hero Introductory Statement
                </label>
                <textarea
                  rows={2}
                  value={draft.heroHeadline}
                  onChange={(e) => setDraft({ ...draft, heroHeadline: e.target.value })}
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Vision Statement
                </label>
                <textarea
                  rows={2}
                  value={draft.visionStatement}
                  onChange={(e) => setDraft({ ...draft, visionStatement: e.target.value })}
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>
            </div>
          )}

          {tab === 'credentials' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-base font-medium text-[#0A2240] dark:text-white">
                  Academic Qualifications
                </h3>
                <div className="mt-3 space-y-3">
                  {draft.qualifications.map((q, idx) => (
                    <div
                      key={q.id}
                      className="grid grid-cols-1 gap-2 border border-slate-200 p-3 sm:grid-cols-6 dark:border-slate-800"
                    >
                      <input
                        type="text"
                        value={q.degree}
                        onChange={(e) => {
                          const next = [...draft.qualifications];
                          next[idx] = { ...q, degree: e.target.value };
                          setDraft({ ...draft, qualifications: next });
                        }}
                        placeholder="Degree"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-3 dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                      <input
                        type="text"
                        value={q.institution}
                        onChange={(e) => {
                          const next = [...draft.qualifications];
                          next[idx] = { ...q, institution: e.target.value };
                          setDraft({ ...draft, qualifications: next });
                        }}
                        placeholder="Institution"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-2 dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                      <input
                        type="text"
                        value={q.period}
                        onChange={(e) => {
                          const next = [...draft.qualifications];
                          next[idx] = { ...q, period: e.target.value };
                          setDraft({ ...draft, qualifications: next });
                        }}
                        placeholder="Year"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-base font-medium text-[#0A2240] dark:text-white">
                  Professional Experience
                </h3>
                <div className="mt-3 space-y-3">
                  {draft.experienceItems.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className="grid grid-cols-1 gap-2 border border-slate-200 p-3 sm:grid-cols-6 dark:border-slate-800"
                    >
                      <input
                        type="text"
                        value={exp.degree}
                        onChange={(e) => {
                          const next = [...draft.experienceItems];
                          next[idx] = { ...exp, degree: e.target.value };
                          setDraft({ ...draft, experienceItems: next });
                        }}
                        placeholder="Role Title"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-3 dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                      <input
                        type="text"
                        value={exp.institution}
                        onChange={(e) => {
                          const next = [...draft.experienceItems];
                          next[idx] = { ...exp, institution: e.target.value };
                          setDraft({ ...draft, experienceItems: next });
                        }}
                        placeholder="Institution"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-2 dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) => {
                          const next = [...draft.experienceItems];
                          next[idx] = { ...exp, period: e.target.value };
                          setDraft({ ...draft, experienceItems: next });
                        }}
                        placeholder="Period"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'metrics' && (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Enter verified numeric figures below. Leave blank to retain an unfabricated editable placeholder.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {draft.metrics.map((metric, idx) => (
                  <div key={metric.id} className="border border-slate-200 p-4 dark:border-slate-800">
                    <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                      {metric.label}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={metric.value === null ? '' : metric.value}
                      onChange={(e) => {
                        const next = [...draft.metrics];
                        next[idx] = { ...metric, value: parseOptionalInt(e.target.value) };
                        setDraft({ ...draft, metrics: next });
                      }}
                      placeholder="Leave blank for placeholder"
                      className="mt-2 w-full border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'charts' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-base font-medium text-[#0A2240] dark:text-white">
                  Annual Output Trajectory (2021–2026)
                </h3>
                <div className="mt-3 space-y-2">
                  {draft.annualRecords.map((rec, idx) => (
                    <div
                      key={rec.year}
                      className="grid grid-cols-3 items-center gap-3 border border-slate-200 p-3 dark:border-slate-800"
                    >
                      <span className="font-mono text-xs font-semibold text-[#0A2240] dark:text-white">
                        {rec.year}
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={rec.publications === null ? '' : rec.publications}
                        onChange={(e) => {
                          const next = [...draft.annualRecords];
                          next[idx] = { ...rec, publications: parseOptionalInt(e.target.value) };
                          setDraft({ ...draft, annualRecords: next });
                        }}
                        placeholder="Publications"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                      <input
                        type="number"
                        min={0}
                        value={rec.initiatives === null ? '' : rec.initiatives}
                        onChange={(e) => {
                          const next = [...draft.annualRecords];
                          next[idx] = { ...rec, initiatives: parseOptionalInt(e.target.value) };
                          setDraft({ ...draft, annualRecords: next });
                        }}
                        placeholder="Initiatives"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-base font-medium text-[#0A2240] dark:text-white">
                  Leadership Focus Allocation (%)
                </h3>
                <div className="mt-3 space-y-2">
                  {draft.focusAllocations.map((item, idx) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-3 items-center gap-3 border border-slate-200 p-3 dark:border-slate-800"
                    >
                      <span className="col-span-2 text-xs font-medium text-[#0A2240] dark:text-slate-200">
                        {item.label}
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={item.weight === null ? '' : item.weight}
                        onChange={(e) => {
                          const next = [...draft.focusAllocations];
                          next[idx] = { ...item, weight: parseOptionalInt(e.target.value) };
                          setDraft({ ...draft, focusAllocations: next });
                        }}
                        placeholder="%"
                        className="border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Official Institutional Email
                </label>
                <input
                  type="email"
                  value={draft.contactEmail}
                  onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                  placeholder="name@institution.edu"
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Office / Cabin Location
                </label>
                <input
                  type="text"
                  value={draft.contactOffice}
                  onChange={(e) => setDraft({ ...draft, contactOffice: e.target.value })}
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  Google Scholar URL
                </label>
                <input
                  type="url"
                  value={draft.scholarUrl}
                  onChange={(e) => setDraft({ ...draft, scholarUrl: e.target.value })}
                  placeholder="https://scholar.google.com/..."
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  ORCID URL
                </label>
                <input
                  type="url"
                  value={draft.orcidUrl}
                  onChange={(e) => setDraft({ ...draft, orcidUrl: e.target.value })}
                  placeholder="https://orcid.org/..."
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={draft.linkedinUrl}
                  onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                  className="mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-[#101B2E] dark:text-white"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F6F8FB] px-6 py-4 dark:border-slate-800 dark:bg-[#101B2E]">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-500 dark:border-slate-700 dark:bg-[#09111E] dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Placeholders</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-4 py-2 text-xs font-semibold text-slate-600 hover:text-[#0A2240] dark:text-slate-300 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(draft);
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 bg-[#0066B2] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004E8A] dark:bg-[#1D78C1]"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Profile Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
