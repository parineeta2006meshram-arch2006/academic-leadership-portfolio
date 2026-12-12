import { useState } from 'react';
import { BarChart3, PenLine } from 'lucide-react';
import { AnnualDataPoint, FocusAllocationItem } from '../data/profileData';

interface ChartsSectionProps {
  annualRecords: AnnualDataPoint[];
  focusAllocations: FocusAllocationItem[];
  onOpenChartsEditor: () => void;
}

export function ChartsSection({ annualRecords, focusAllocations, onOpenChartsEditor }: ChartsSectionProps) {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);
  const [hoveredFocusId, setHoveredFocusId] = useState<string | null>(null);
  const [seriesView, setSeriesView] = useState<'both' | 'publications' | 'initiatives'>('both');

  const hasAnnualData = annualRecords.some((r) => r.publications !== null || r.initiatives !== null);
  const hasFocusData = focusAllocations.some((f) => f.weight !== null);

  const maxAnnualValue = Math.max(
    10,
    ...annualRecords.map((r) => Math.max(r.publications ?? 0, r.initiatives ?? 0))
  );

  // SVG Chart Dimensions
  const chartWidth = 560;
  const chartHeight = 250;
  const padLeft = 42;
  const padRight = 20;
  const padTop = 24;
  const padBottom = 36;
  const plotWidth = chartWidth - padLeft - padRight;
  const plotHeight = chartHeight - padTop - padBottom;

  const activeYearRecord = annualRecords.find((r) => r.year === hoveredYear) ?? null;
  const activeFocusItem = focusAllocations.find((f) => f.id === hoveredFocusId) ?? null;

  return (
    <section
      id="analytics"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 lg:py-28 dark:border-slate-800 dark:bg-[#09111E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
              Scholarly &amp; Institutional Analytics
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-medium leading-[1.2] text-[#0A2240] sm:text-4xl dark:text-white">
              Data Visualization of Academic Output &amp; Stewardship Focus.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {hasAnnualData || hasFocusData
                ? 'Displaying user-verified records'
                : 'Editable Placeholder Charts · Enter verified records'}
            </span>
            <button
              type="button"
              onClick={onOpenChartsEditor}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#0066B2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004E8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B2] dark:bg-[#1D78C1] dark:hover:bg-[#1662A0]"
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Chart Data</span>
            </button>
          </div>
        </div>

        {/* Two-Chart Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Chart 1 (7 Columns): Annual Publications & Initiatives Bar Trajectory */}
          <div className="border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#101B2E]">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#0A2240] dark:text-white">
                  Annual Output Trajectory (2021–2026)
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {hasAnnualData
                    ? 'Hover or tap bars to inspect yearly publications and initiatives'
                    : 'Placeholder baseline · Populate annual publication and initiative counts via Edit Chart Data'}
                </p>
              </div>

              {/* Functional Series Filter */}
              <div className="flex items-center gap-1 bg-white p-1 border border-slate-200 dark:border-slate-700 dark:bg-[#09111E]">
                {(
                  [
                    { id: 'both', label: 'Combined' },
                    { id: 'publications', label: 'Publications' },
                    { id: 'initiatives', label: 'Initiatives' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSeriesView(mode.id)}
                    className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      seriesView === mode.id
                        ? 'bg-[#0066B2] text-white dark:bg-[#1D78C1]'
                        : 'text-slate-600 hover:text-[#0A2240] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive SVG Chart */}
            <div className="relative mt-6">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                role="img"
                aria-label="Annual scholarly publications and academic initiatives chart"
                className="h-auto w-full overflow-visible"
              >
                {/* Horizontal Gridlines & Y-Axis Ticks */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                  const y = padTop + plotHeight * (1 - ratio);
                  const tickValue = Math.round(maxAnnualValue * ratio);
                  return (
                    <g key={idx}>
                      <line
                        x1={padLeft}
                        y1={y}
                        x2={chartWidth - padRight}
                        y2={y}
                        className="stroke-slate-200 dark:stroke-slate-700/70"
                        strokeDasharray={ratio === 0 ? undefined : '3 3'}
                        strokeWidth="1"
                      />
                      <text
                        x={padLeft - 10}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 font-mono text-[10px] tabular-nums dark:fill-slate-500"
                      >
                        {hasAnnualData ? tickValue : '—'}
                      </text>
                    </g>
                  );
                })}

                {/* Bars per Year */}
                {annualRecords.map((record, i) => {
                  const bandWidth = plotWidth / annualRecords.length;
                  const groupCenter = padLeft + bandWidth * i + bandWidth / 2;
                  const barWidth = seriesView === 'both' ? 16 : 24;
                  const gap = seriesView === 'both' ? 4 : 0;

                  const pubVal = record.publications ?? 0;
                  const initVal = record.initiatives ?? 0;
                  const pubHeight = hasAnnualData ? (pubVal / maxAnnualValue) * plotHeight : 14;
                  const initHeight = hasAnnualData ? (initVal / maxAnnualValue) * plotHeight : 10;

                  const isHovered = hoveredYear === record.year;

                  return (
                    <g
                      key={record.year}
                      onMouseEnter={() => setHoveredYear(record.year)}
                      onMouseLeave={() => setHoveredYear(null)}
                      onClick={() => setHoveredYear(record.year)}
                      className="cursor-pointer"
                    >
                      {/* Hover column backdrop */}
                      <rect
                        x={padLeft + bandWidth * i + 4}
                        y={padTop}
                        width={bandWidth - 8}
                        height={plotHeight}
                        className={
                          isHovered
                            ? 'fill-[#0066B2]/8 transition-colors dark:fill-[#60A5FA]/10'
                            : 'fill-transparent transition-colors'
                        }
                      />

                      {/* Publications Bar */}
                      {(seriesView === 'both' || seriesView === 'publications') && (
                        <rect
                          x={seriesView === 'both' ? groupCenter - barWidth - gap / 2 : groupCenter - barWidth / 2}
                          y={padTop + plotHeight - pubHeight}
                          width={barWidth}
                          height={pubHeight}
                          className={`transition-all duration-300 ${
                            hasAnnualData
                              ? 'fill-[#0066B2] dark:fill-[#3B8CE2]'
                              : 'fill-slate-300/60 stroke-slate-400 stroke-[1] dark:fill-slate-700/50 dark:stroke-slate-600'
                          }`}
                          strokeDasharray={hasAnnualData ? undefined : '2 2'}
                        />
                      )}

                      {/* Initiatives Bar */}
                      {(seriesView === 'both' || seriesView === 'initiatives') && (
                        <rect
                          x={seriesView === 'both' ? groupCenter + gap / 2 : groupCenter - barWidth / 2}
                          y={padTop + plotHeight - initHeight}
                          width={barWidth}
                          height={initHeight}
                          className={`transition-all duration-300 ${
                            hasAnnualData
                              ? 'fill-[#0A2240] dark:fill-[#93C5FD]'
                              : 'fill-slate-200/70 stroke-slate-400 stroke-[1] dark:fill-slate-800/60 dark:stroke-slate-600'
                          }`}
                          strokeDasharray={hasAnnualData ? undefined : '2 2'}
                        />
                      )}

                      {/* Year Label */}
                      <text
                        x={groupCenter}
                        y={chartHeight - 10}
                        textAnchor="middle"
                        className={`font-mono text-[11px] tabular-nums ${
                          isHovered
                            ? 'fill-[#0066B2] font-semibold dark:fill-[#60A5FA]'
                            : 'fill-slate-500 dark:fill-slate-400'
                        }`}
                      >
                        {record.year}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Interactive Tooltip Readout */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                <div className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <span className="h-2.5 w-2.5 bg-[#0066B2] dark:bg-[#3B8CE2]" aria-hidden="true" />
                    <span>Publications</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <span className="h-2.5 w-2.5 bg-[#0A2240] dark:bg-[#93C5FD]" aria-hidden="true" />
                    <span>Initiatives</span>
                  </span>
                </div>

                <div className="font-mono text-xs text-[#0A2240] tabular-nums dark:text-slate-200">
                  {activeYearRecord ? (
                    <span>
                      {activeYearRecord.year}:{' '}
                      {activeYearRecord.publications !== null ? `${activeYearRecord.publications} pubs` : 'Placeholder'}{' '}
                      ·{' '}
                      {activeYearRecord.initiatives !== null
                        ? `${activeYearRecord.initiatives} initiatives`
                        : 'Placeholder'}
                    </span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                      {hasAnnualData ? 'Hover a year column to inspect' : 'Placeholder bars shown (0 fabricated values)'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Chart 2 (5 Columns): Stewardship & Domain Focus Allocation */}
          <div className="flex flex-col justify-between border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-[#101B2E]">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#0A2240] dark:text-white">
                    Leadership Focus Allocation
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {hasFocusData
                      ? 'Verified percentage distribution across academic pillars'
                      : 'Non-fabricated domain scaffold · Set verified % weights in Edit Chart Data'}
                  </p>
                </div>
                <BarChart3 className="h-5 w-5 shrink-0 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
              </div>

              <div className="mt-6 space-y-5">
                {focusAllocations.map((item, idx) => {
                  const isConfigured = item.weight !== null && !Number.isNaN(item.weight);
                  const pct = isConfigured ? Math.min(100, Math.max(0, item.weight as number)) : 0;
                  const isHovered = hoveredFocusId === item.id;

                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setHoveredFocusId(item.id)}
                      onMouseLeave={() => setHoveredFocusId(null)}
                      className="group cursor-default"
                    >
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-medium text-[#0A2240] dark:text-slate-100">
                          0{idx + 1}. {item.label}
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {isConfigured ? `${pct}%` : 'Editable %'}
                        </span>
                      </div>

                      <div className="mt-2 h-2.5 w-full overflow-hidden bg-slate-200 dark:bg-[#09111E]">
                        {isConfigured ? (
                          <div
                            className="h-full bg-[#0066B2] transition-all duration-500 dark:bg-[#3B8CE2]"
                            style={{ width: `${pct}%` }}
                          />
                        ) : (
                          <div
                            className="h-full border border-dashed border-slate-400/60 bg-slate-300/40 dark:border-slate-600 dark:bg-slate-700/40"
                            style={{ width: '100%' }}
                          />
                        )}
                      </div>

                      {isHovered && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {activeFocusItem ? (
                <span>
                  Selected: <strong className="text-[#0A2240] dark:text-white">{activeFocusItem.label}</strong>
                </span>
              ) : (
                <span>Hover any bar to view domain scope, or edit values to visualize verified ratios.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
