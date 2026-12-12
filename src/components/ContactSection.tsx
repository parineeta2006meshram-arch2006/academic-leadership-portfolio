import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, PenLine, Send } from 'lucide-react';
import { ProfileData } from '../data/profileData';

interface ContactSectionProps {
  profile: ProfileData;
  onOpenContactEditor: () => void;
}

export function ContactSection({ profile, onOpenContactEditor }: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [subject, setSubject] = useState('Academic Collaboration Inquiry');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(profile.contactEmail.trim());
  const externalLinks = [
    { label: 'Google Scholar', url: profile.scholarUrl.trim() },
    { label: 'ORCID Registry', url: profile.orcidUrl.trim() },
    { label: 'LinkedIn Profile', url: profile.linkedinUrl.trim() },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;

    if (hasEmail) {
      const mailtoUrl = `mailto:${encodeURIComponent(profile.contactEmail.trim())}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`From: ${senderName}${senderOrg ? ` (${senderOrg})` : ''}\n\n${message}`)}`;
      window.location.href = mailtoUrl;
      setSubmittedNote(`Prepared email draft for ${profile.contactEmail.trim()} in your mail client.`);
    } else {
      setSubmittedNote(
        'Inquiry formatted locally. Configure an official institutional email in Edit Profile to route messages directly.'
      );
    }
  };

  const handleCopySummary = async () => {
    const formatted = `To: ${profile.fullName}\nSubject: ${subject}\nFrom: ${senderName || 'Visitor'}${
      senderOrg ? ` (${senderOrg})` : ''
    }\n\n${message || '(No message entered)'}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-slate-200 bg-white py-20 sm:py-24 lg:py-28 dark:border-slate-800 dark:bg-[#09111E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Closing Editorial Statement & Verified Contact Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0066B2] uppercase dark:text-[#60A5FA]">
                Closing &amp; Correspondence
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.2] text-[#0A2240] sm:text-4xl dark:text-white">
                {profile.closingStatement}
              </h2>

              <div className="mt-8 space-y-6 border-t border-slate-200 pt-8 dark:border-slate-800">
                {/* Official Email Slot */}
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Official Correspondence
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${profile.contactEmail.trim()}`}
                        className="mt-1 inline-block text-sm font-medium text-[#0A2240] underline-offset-4 hover:text-[#0066B2] hover:underline dark:text-slate-100 dark:hover:text-[#60A5FA]"
                      >
                        {profile.contactEmail.trim()}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenContactEditor}
                        className="mt-1 text-left text-sm text-slate-500 underline-offset-4 hover:text-[#0066B2] hover:underline dark:text-slate-400 dark:hover:text-[#60A5FA]"
                      >
                        [Official Institutional Email Placeholder — Click to configure]
                      </button>
                    )}
                  </div>
                </div>

                {/* Office Location Slot */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0066B2] dark:text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Institutional Office
                    </p>
                    <p className="mt-1 text-sm text-[#0A2240] dark:text-slate-200">{profile.contactOffice}</p>
                  </div>
                </div>

                {/* Scholarly Links */}
                <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Scholarly Profiles &amp; Directories
                    </p>
                    <button
                      type="button"
                      onClick={onOpenContactEditor}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0066B2] hover:underline dark:text-[#60A5FA]"
                    >
                      <PenLine className="h-3 w-3" aria-hidden="true" />
                      <span>Configure Links</span>
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-3">
                    {externalLinks.map((link) =>
                      link.url ? (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 border border-slate-300 bg-[#F6F8FB] px-3.5 py-1.5 text-xs font-medium text-[#0A2240] transition-colors hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:bg-[#101B2E] dark:text-slate-200 dark:hover:border-[#60A5FA]"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          key={link.label}
                          type="button"
                          onClick={onOpenContactEditor}
                          className="inline-flex min-h-[38px] items-center gap-1.5 border border-dashed border-slate-300 px-3.5 py-1.5 text-xs text-slate-500 transition-colors hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:text-slate-400 dark:hover:border-[#60A5FA]"
                        >
                          <span>{link.label} (Add URL)</span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Structured Correspondence Composer */}
          <div className="border border-slate-200 bg-[#F6F8FB] p-6 sm:p-9 lg:col-span-7 dark:border-slate-800 dark:bg-[#101B2E]">
            <h3 className="font-serif text-2xl font-medium text-[#0A2240] dark:text-white">
              Compose Academic Inquiry
            </h3>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Prepare a formal message for research collaboration, speaking invitations, or institutional consultation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Dr. Ananya Kulkarni"
                    className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2240] placeholder:text-slate-400 focus:border-[#0066B2] focus:outline-none dark:border-slate-700 dark:bg-[#09111E] dark:text-white dark:focus:border-[#60A5FA]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200"
                  >
                    Institution / Organization
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="University, Lab, or Council"
                    className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2240] placeholder:text-slate-400 focus:border-[#0066B2] focus:outline-none dark:border-slate-700 dark:bg-[#09111E] dark:text-white dark:focus:border-[#60A5FA]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-subject"
                  className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200"
                >
                  Subject Area
                </label>
                <select
                  id="inquiry-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2240] focus:border-[#0066B2] focus:outline-none dark:border-slate-700 dark:bg-[#09111E] dark:text-white dark:focus:border-[#60A5FA]"
                >
                  <option value="Academic Collaboration Inquiry">Academic Collaboration Inquiry</option>
                  <option value="Research & Grant Consultation">Research &amp; Grant Consultation</option>
                  <option value="Incubation & Innovation Mentorship">Incubation &amp; Innovation Mentorship</option>
                  <option value="Keynote / Academic Advisory Invitation">Keynote / Academic Advisory Invitation</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold text-[#0A2240] dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details of your academic inquiry or proposed collaboration..."
                  className="mt-1.5 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2240] placeholder:text-slate-400 focus:border-[#0066B2] focus:outline-none dark:border-slate-700 dark:bg-[#09111E] dark:text-white dark:focus:border-[#60A5FA]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#0066B2] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004E8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B2] dark:bg-[#1D78C1] dark:hover:bg-[#1662A0]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{hasEmail ? 'Open Email Draft' : 'Prepare Inquiry'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0A2240] transition-colors hover:border-[#0066B2] hover:text-[#0066B2] dark:border-slate-700 dark:bg-[#09111E] dark:text-slate-200 dark:hover:border-[#60A5FA]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#0066B2]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied Summary' : 'Copy Message Text'}</span>
                </button>
              </div>

              {submittedNote && (
                <p
                  role="status"
                  className="border border-[#0066B2]/30 bg-white p-3.5 text-xs leading-relaxed text-[#0A2240] dark:border-[#60A5FA]/30 dark:bg-[#09111E] dark:text-slate-200"
                >
                  {submittedNote}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
