import { useEffect, useState } from 'react';
import { Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';

interface NavbarProps {
  initials: string;
  brandTitle: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenEditor: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contributions', label: 'Contributions' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ initials, brandTitle, theme, onToggleTheme, onOpenEditor }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#09111E]/95'
          : 'border-b border-slate-200/60 bg-white dark:border-slate-800/60 dark:bg-[#09111E]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Initials & Single-line Brand Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B2]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#0066B2] font-serif text-sm font-semibold tracking-wider text-white dark:bg-[#1D78C1]">
            {initials || 'AL'}
          </span>
          <span className="font-serif text-base font-semibold tracking-tight text-[#0A2240] sm:text-lg dark:text-white">
            {brandTitle}
          </span>
        </a>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B2] ${
                  isActive
                    ? 'text-[#0066B2] dark:text-[#60A5FA]'
                    : 'text-slate-600 hover:text-[#0A2240] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#0066B2] transition-transform duration-200 dark:bg-[#60A5FA] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle, Edit Profile Action & Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0066B2] hover:text-[#0066B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B2] dark:border-slate-700 dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onOpenEditor}
            className="hidden items-center gap-2 bg-[#0066B2] px-4 py-2.5 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#004E8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B2] sm:inline-flex dark:bg-[#1D78C1] dark:hover:bg-[#1662A0]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-white text-slate-800 transition-colors hover:border-[#0066B2] lg:hidden dark:border-slate-700 dark:bg-[#101B2E] dark:text-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#09111E]">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between border-b border-slate-100 px-2 py-2.5 text-sm font-medium transition-colors dark:border-slate-800/70 ${
                    isActive
                      ? 'text-[#0066B2] dark:text-[#60A5FA]'
                      : 'text-slate-700 hover:text-[#0066B2] dark:text-slate-200 dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-mono text-[#0066B2] dark:text-[#60A5FA]">Active</span>}
                </a>
              );
            })}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEditor();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0066B2] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004E8A] dark:bg-[#1D78C1]"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Customize Profile Data</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
