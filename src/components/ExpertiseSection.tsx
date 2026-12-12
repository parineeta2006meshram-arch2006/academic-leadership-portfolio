import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERTISE_NODES, ExpertiseNode } from '../data/profileData';

export function ExpertiseSection() {
  const [selectedNode, setSelectedNode] = useState<ExpertiseNode>(EXPERTISE_NODES[0]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedNode.id;
  const activeNode = EXPERTISE_NODES.find((n) => n.id === activeId) ?? selectedNode;

  const centerX = 230;
  const centerY = 235;
  const baseRadius = 148;

  const getNodeCoords = (node: ExpertiseNode) => {
    const r = node.id === 'pedagogy' ? 156 : baseRadius;
    const rad = (node.angle * Math.PI) / 180;
    return {
      x: centerX + r * Math.cos(rad),
      y: centerY + r * Math.sin(rad),
    };
  };

  const isPedagogyActive = activeNode.id === 'pedagogy';

  return (
    <section
      id="expertise"
      className="border-b border-slate-200 bg-[#F6F8FB] py-20 sm:py-24 lg:py-28 dark:border-slate-800 dark:bg-[#0C1524]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-slate-200 pb-8 lg:grid-cols-12 lg:items-end dark:border-slate-800">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
              Expertise &amp; Research Interests
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.2] text-[#0A2240] sm:text-4xl dark:text-white">
              Interconnected Domains of Academic &amp; Institutional Practice.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Hover or select any node in the radial diagram to inspect corresponding research disciplines,
              methodologies, and institutional focus areas.
            </p>
          </div>
        </div>

        {/* Interactive Radial Visualization + Editorial Detail Panel */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left 6 Columns: Interactive Radial SVG Diagram with Prominent Pedagogy Crown Node */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative w-full max-w-[460px]">
              <svg
                viewBox="0 0 460 460"
                role="img"
                aria-label="Interactive radial diagram of academic leadership expertise areas, highlighting Pedagogy as foundational focus"
                className="h-auto w-full select-none"
              >
                {/* Concentric Orbit Hairlines */}
                <circle
                  cx={centerX}
                  cy={centerY}
                  r={baseRadius}
                  fill="none"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx={centerX}
                  cy={centerY}
                  r={baseRadius * 0.56}
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="1"
                />

                {/* Inter-Node Polygon Perimeter */}
                <polygon
                  points={EXPERTISE_NODES.map((n) => {
                    const { x, y } = getNodeCoords(n);
                    return `${x},${y}`;
                  }).join(' ')}
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="1"
                />

                {/* Radial Spokes */}
                {EXPERTISE_NODES.map((node) => {
                  const { x, y } = getNodeCoords(node);
                  const isActive = node.id === activeNode.id;
                  const isPedagogy = node.id === 'pedagogy';
                  return (
                    <line
                      key={`spoke-${node.id}`}
                      x1={centerX}
                      y1={centerY}
                      x2={x}
                      y2={y}
                      strokeWidth={isPedagogy ? (isActive ? 3.2 : 2.2) : isActive ? 2.5 : 1.25}
                      className={
                        isActive
                          ? 'stroke-[#0066B2] transition-all duration-200 dark:stroke-[#60A5FA]'
                          : isPedagogy
                            ? 'stroke-[#0066B2]/50 transition-all duration-200 dark:stroke-[#60A5FA]/50'
                            : 'stroke-slate-300 transition-all duration-200 dark:stroke-slate-700'
                      }
                    />
                  );
                })}

                {/* Central Hub Node */}
                <g>
                  <circle
                    cx={centerX}
                    cy={centerY}
                    r={52}
                    className="fill-[#0A2240] stroke-[#0066B2] dark:fill-[#101B2E] dark:stroke-[#60A5FA]"
                    strokeWidth="2"
                  />
                  <text
                    x={centerX}
                    y={centerY - 7}
                    textAnchor="middle"
                    className="fill-blue-200 font-mono text-[9px] tracking-widest uppercase"
                  >
                    Core Focus
                  </text>
                  <text
                    x={centerX}
                    y={centerY + 13}
                    textAnchor="middle"
                    className={`fill-white font-serif font-medium ${
                      isPedagogyActive ? 'text-[16px]' : 'text-[13px]'
                    }`}
                  >
                    {activeNode.shortLabel}
                  </text>
                </g>

                {/* Outer Interactive Expertise Nodes (Pedagogy noticeably larger & more prominent) */}
                {EXPERTISE_NODES.map((node, index) => {
                  const { x, y } = getNodeCoords(node);
                  const isActive = node.id === activeNode.id;
                  const isPedagogy = node.id === 'pedagogy';
                  const nodeRadius = isPedagogy ? (isActive ? 50 : 45) : isActive ? 37 : 31;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${node.label}`}
                      aria-pressed={selectedNode.id === node.id}
                      onClick={() => setSelectedNode(node)}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNode(node);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isPedagogy && (
                        <circle
                          cx={x}
                          cy={y}
                          r={nodeRadius + 6}
                          fill="none"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                          className="stroke-[#0066B2]/55 dark:stroke-[#60A5FA]/55"
                        />
                      )}

                      <circle
                        cx={x}
                        cy={y}
                        r={nodeRadius}
                        strokeWidth={isPedagogy ? 2.25 : isActive ? 2 : 1}
                        className={
                          isActive
                            ? 'fill-[#0066B2] stroke-white shadow-md transition-all duration-200 dark:fill-[#1D78C1] dark:stroke-slate-900'
                            : isPedagogy
                              ? 'fill-white stroke-[#0066B2] transition-all duration-200 dark:fill-[#101B2E] dark:stroke-[#60A5FA]'
                              : 'fill-white stroke-slate-300 transition-all duration-200 hover:stroke-[#0066B2] dark:fill-[#101B2E] dark:stroke-slate-700 dark:hover:stroke-[#60A5FA]'
                        }
                      />

                      <text
                        x={x}
                        y={isPedagogy ? y - 9 : y - 5}
                        textAnchor="middle"
                        className={`font-mono tabular-nums ${isPedagogy ? 'text-[10px]' : 'text-[9px]'} ${
                          isActive
                            ? 'fill-blue-100'
                            : isPedagogy
                              ? 'fill-[#0066B2] dark:fill-[#60A5FA]'
                              : 'fill-slate-400 dark:fill-slate-500'
                        }`}
                      >
                        0{index + 1}
                      </text>

                      <text
                        x={x}
                        y={isPedagogy ? y + 11 : y + 10}
                        textAnchor="middle"
                        className={`${
                          isPedagogy
                            ? 'font-serif text-[15px] font-semibold'
                            : 'font-sans text-[11px] font-semibold'
                        } ${isActive ? 'fill-white' : 'fill-[#0A2240] dark:fill-slate-100'}`}
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right 6 Columns: Selected Domain Editorial Dossier + Prominent Pedagogy Selector */}
          <div className="lg:col-span-6">
            {/* Compact Interactive Domain Selector Strip (Pedagogy Given Natural Priority Scale) */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              {EXPERTISE_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                const isPedagogy = node.id === 'pedagogy';
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={`border whitespace-nowrap shrink-0 transition-colors ${
                      isPedagogy
                        ? 'min-h-[44px] px-4 py-2 font-serif text-sm font-semibold'
                        : 'min-h-[38px] px-3 py-1.5 text-xs font-medium'
                    } ${
                      isSelected
                        ? 'border-[#0066B2] bg-[#0066B2] text-white dark:border-[#1D78C1] dark:bg-[#1D78C1]'
                        : isPedagogy
                          ? 'border-[#0066B2]/50 bg-white text-[#0A2240] hover:border-[#0066B2] hover:text-[#0066B2] dark:border-[#60A5FA]/50 dark:bg-[#101B2E] dark:text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#60A5FA]'
                    }`}
                  >
                    {node.shortLabel}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="border border-slate-200 bg-white p-7 sm:p-9 dark:border-slate-800 dark:bg-[#101B2E]"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span className="font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
                  {activeNode.category}
                </span>
                <span>{isPedagogyActive ? 'Primary Core Focus' : 'Interactive Domain'}</span>
              </div>

              <h3
                className={`mt-5 font-serif font-medium text-[#0A2240] dark:text-white ${
                  isPedagogyActive ? 'text-3xl sm:text-[2.2rem] leading-tight' : 'text-2xl sm:text-3xl'
                }`}
              >
                {activeNode.label}
              </h3>

              <p
                className={`mt-4 leading-relaxed text-slate-600 dark:text-slate-300 ${
                  isPedagogyActive ? 'text-base sm:text-[16.5px]' : 'text-[15px]'
                }`}
              >
                {activeNode.description}
              </p>

              {/* Sub-disciplines rendered cleanly without pill badges */}
              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Connected Sub-Disciplines &amp; Focus
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeNode.subDisciplines.map((sub) => (
                    <div
                      key={sub}
                      className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-medium text-[#0A2240] dark:border-slate-800/80 dark:text-slate-200"
                    >
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
