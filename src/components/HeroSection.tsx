import { ArrowRight, Compass, FlaskConical, GraduationCap, Landmark, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGE_ASSETS, ProfileData } from '../data/profileData';

interface HeroSectionProps {
  profile: ProfileData;
  onOpenEditor: () => void;
}

const FLOATING_PILLARS = [
  {
    id: 'excellence',
    targetId: 'about',
    title: 'Academic Excellence',
    icon: GraduationCap,
    lead: 'Outcome-based curriculum architecture',
    highlight: 'rigorous scholarly standards',
    tail: 'and continuous faculty quality enhancement.',
  },
  {
    id: 'research',
    targetId: 'expertise',
    title: 'Research & Innovation',
    icon: FlaskConical,
    lead: 'Interdisciplinary laboratories focused on',
    highlight: 'methodical inquiry',
    tail: 'and translational prototype validation.',
  },
  {
    id: 'mentorship',
    targetId: 'contributions',
    title: 'Student Mentorship',
    icon: Users,
    lead: 'Structured thesis supervision, seminars, and',
    highlight: 'whole-scholar guidance',
    tail: 'preparing graduates for leadership.',
  },
  {
    id: 'leadership',
    targetId: 'leadership',
    title: 'Institutional Leadership',
    icon: Landmark,
    lead: 'Long-horizon governance, accreditation, and',
    highlight: 'collaborative stewardship',
    tail: 'across academic and incubation ecosystems.',
  },
] as const;

function renderAccentedHeadline(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const words = trimmed.split(/\s+/);
  if (words.length <= 1) {
    return <span className="text-[#4EA8F5]">{trimmed}</span>;
  }
  const lastWord = words[words.length - 1];
  const leading = words.slice(0, -1).join(' ');
  return (
    <>
      <span>{leading} </span>
      <span className="text-[#4EA8F5]">{lastWord}</span>
    </>
  );
}

export function HeroSection({ profile, onOpenEditor }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative bg-[#F6F8FB] dark:bg-[#0C1524]"
    >
      {/* Full-Width Immersive Hero Canvas (Overflow-clipped only for ambient background motion) */}
      <div className="relative flex min-h-[470px] w-full items-center justify-center overflow-hidden bg-[#08172B] pb-28 pt-14 sm:min-h-[520px] sm:pb-36 sm:pt-16 lg:min-h-[545px] lg:pb-40 lg:pt-20">
        {/* Background Institutional Photograph with Slow Entrance & Subtle Motion */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.09 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={IMAGE_ASSETS.campusArchitecture}
            alt=""
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Sophisticated Dark Navy-Charcoal Overlay for Crisp Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071528]/80 via-[#091B34]/75 to-[#061121]/90"
        />

        {/* Subtle Academic Blue Radial Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,178,0.22)_0%,transparent_68%)]"
        />

        {/* Centered Editorial Hero Typography & Dual CTAs */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-wider text-blue-200 uppercase sm:text-sm"
          >
            <span>{profile.fullName}</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="text-slate-200">{profile.designation}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-4xl font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
          >
            {renderAccentedHeadline(profile.heroHeadline)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base"
          >
            {profile.heroSummary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#0066B2] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#147BD1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:text-sm"
            >
              <span>Explore Profile</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/60 bg-white/5 px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 backdrop-blur-xs transition-all duration-200 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:text-sm"
            >
              <span>Contact Us</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.52 }}
            className="mt-4"
          >
            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <Compass className="h-3.5 w-3.5 text-[#4EA8F5]" aria-hidden="true" />
              <span>{profile.institution} · Customize Profile Data</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* SIGNATURE FLOATING DARK 4-COLUMN FEATURE PANEL (Overlaps Hero Bottom & Next Light Section) */}
      <div className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:-mt-24 sm:px-6 lg:-mt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 58, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="border border-slate-800/90 bg-[#10151D] text-white shadow-[0_24px_56px_-14px_rgba(7,17,32,0.58)] dark:border-slate-700/80 dark:bg-[#0D1420] dark:shadow-[0_28px_64px_-12px_rgba(0,0,0,0.75)]"
        >
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
            {FLOATING_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  onClick={() => scrollToSection(pillar.targetId)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.64 + idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -3 }}
                  className={`group flex flex-col items-center px-6 py-8 text-center transition-colors duration-200 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4EA8F5] sm:px-7 sm:py-9 ${
                    idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10 lg:border-l-0' : ''}`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center text-[#4EA8F5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110">
                    <Icon className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
                  </div>

                  <h2 className="font-serif text-lg font-medium tracking-tight text-white transition-colors group-hover:text-[#7AC0FF]">
                    {pillar.title}
                  </h2>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    {pillar.lead}{' '}
                    <span className="font-medium text-[#5EB2FA]">{pillar.highlight}</span>{' '}
                    {pillar.tail}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
