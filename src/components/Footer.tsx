import { ArrowUp, ExternalLink } from 'lucide-react';

interface FooterProps {
  leaderName: string;
  institution: string;
}

export function Footer({ leaderName, institution }: FooterProps) {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A2240] py-14 text-white dark:bg-[#060C16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 border-b border-white/15 pb-10 md:grid-cols-12">
          {/* Left Identity Summary */}
          <div className="md:col-span-7">
            <p className="font-serif text-xl font-medium text-white">{leaderName}</p>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-blue-200/80">{institution}</p>
          </div>

          {/* Right Required Attribution Link */}
          <div className="md:col-span-5 md:flex md:flex-col md:items-end md:text-right">
            <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">
              Institutional Credit
            </p>
            <a
              href="https://www.dypcoei.edu.in/incubation-centre/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[40px] items-center gap-2 border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-[#0066B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Designed by Incubation Center, DYPCOEI</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>Academic Leadership Profile</p>
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top of page"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
