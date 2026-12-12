import { ExternalLink } from 'lucide-react';

interface FooterProps {
  leaderName: string;
  institution: string;
}

export function Footer({ leaderName, institution }: FooterProps) {
  return (
    <footer className="bg-[#0A2240] py-14 text-white dark:bg-[#060C16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          {/* Left Identity Summary */}
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-medium text-white">{leaderName}</p>
            <p className="mt-2 text-xs leading-relaxed text-blue-200/80">{institution}</p>
          </div>

          {/* Center Required Developer Credits */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">Developed by:</p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
              <li>Parth Shahare</li>
              <li>Sonakshi Nazarkar</li>
              <li>Parineeta Meshram</li>
            </ul>
          </div>

          {/* Right Required DYPCOEI Incubation Centre Working Link */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">
              Institutional Partner
            </p>
            <a
              href="https://www.dypcoei.edu.in/incubation-centre/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[40px] items-center gap-2 border border-white/25 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-[#0066B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>DYPCOEI Incubation Centre</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>Academic Leadership Profile</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#home" className="transition-colors hover:text-white">
              Back to Top
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.dypcoei.edu.in/incubation-centre/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              DYPCOEI Incubation Centre
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
