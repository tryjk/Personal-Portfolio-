import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  EDUCATION_CREDENTIALS,
  EXPERIENCE_ITEMS,
  OFF_CLOCK_ITEMS,
  PROJECTS,
  RESUME_PDF_URL,
  SKILL_DOMAINS,
  type ProjectItem,
  type SkillCategory,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  filterSkillDomains,
  validateContactForm,
  type ContactValidationResult,
} from '../utils/portfolioLogic';

const SKILL_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'servers', label: 'Servers & Identity' },
  { id: 'security', label: 'Network & Security' },
  { id: 'cloud', label: 'Cloud & RMM' },
  { id: 'ops', label: 'VoIP & Helpdesk' },
];

export function PortfolioSections() {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [validation, setValidation] = useState<ContactValidationResult | null>(null);
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const visibleSkills = filterSkillDomains(SKILL_DOMAINS, skillFilter);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm({ name, email, message });
    setValidation(result);
    if (!result.valid) {
      setSubmittedHref(null);
      return;
    }
    setSubmittedHref(buildMailtoHref(CONTACT_INFO.email, { name, email, message }));
  };

  return (
    <>
      {/* === ABOUT & SKILL MATRIX === */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-slate-800/80 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-sky-400">
                Profile &amp; Core Stack
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                About Me
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                Armed with an M.Sc. in Infrastructure Management and Cyber Security from Gujarat
                University and too much black coffee, I spend my days administering Windows Server
                &amp; Entra ID, hardening Sophos, WatchGuard, and pfSense perimeters, and automating
                endpoint patching with Tactical RMM &amp; Action1.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                From international L1/L2 escalations and IT Asset Management to RingCentral &amp;
                Aircall cloud telephony, I focus on turning fragile manual IT work into predictable,
                well-documented systems.
              </p>

              {/* Education & Certifications */}
              <div className="mt-10 border-t border-slate-800 pt-7">
                <h3 className="font-display text-lg font-bold text-white">
                  Education &amp; Certifications
                </h3>
                <div className="mt-4 divide-y divide-slate-800">
                  {EDUCATION_CREDENTIALS.map((cred) => (
                    <div key={cred.title} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="font-mono text-xs text-slate-400 tabular-nums">
                        {cred.period} · {cred.type}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-100">{cred.title}</p>
                      <p className="text-xs text-slate-400">{cred.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Filtered Technical Strengths */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Core Technical Strengths
                </h3>
                <div
                  role="tablist"
                  aria-label="Filter Technical Skills"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1"
                >
                  {SKILL_TABS.map((tab) => {
                    const active = skillFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSkillFilter(tab.id)}
                        className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'bg-sky-500 text-slate-950 shadow-sm'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                data-testid="skill-domains-grid"
                className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {visibleSkills.map((domain) => (
                  <article
                    key={domain.id}
                    className="rounded-xl border border-slate-800 bg-[#111827] p-5 transition-colors hover:border-sky-500/50"
                  >
                    <h4 className="font-display text-base font-bold text-white">{domain.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {domain.highlight}
                    </p>
                    <p className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-xs leading-relaxed text-slate-300">
                      {domain.items.join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === CAREER EXPERIENCE === */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-t border-slate-800/80 bg-[#0D1321] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-sky-400">Career Timeline</p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Experience
          </h2>

          <div className="mt-10 space-y-5">
            {EXPERIENCE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-7 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">{item.role}</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.company} · {item.location}
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* === PROJECTS & LEADERSHIP === */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-t border-slate-800/80 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-sky-400">
            Engineering &amp; Campus Impact
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Projects &amp; Leadership
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-colors hover:border-sky-500/60"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    0{index + 1}. {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-sky-400">{project.stack}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-sm font-semibold text-sky-400 hover:text-sky-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-500"
                  >
                    Inspect Details
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white whitespace-nowrap"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* === BEYOND THE TERMINAL === */}
      <section
        id="beyond"
        aria-labelledby="beyond-heading"
        className="border-t border-slate-800/80 bg-[#0D1321] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-sky-400">Off-Clock</p>
          <h2
            id="beyond-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Beyond the Terminal
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {OFF_CLOCK_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-800 bg-[#111827] p-6"
              >
                <p className="text-xs font-medium text-sky-400">{item.kicker}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{item.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* === CONTACT & FOOTER === */}
      <footer
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-slate-800/80 bg-[#090D16] py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Direct Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-sky-400">Get in Touch</p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Let&apos;s Connect
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Open to L2 Infrastructure / Security Team Lead roles and remote RMM, Microsoft 365,
                and Firewall operations consulting.
              </p>

              <div className="mt-8 space-y-3 text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2 font-semibold text-slate-100 hover:text-sky-400"
                  >
                    <Mail className="h-4 w-4 text-sky-400" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-sky-500"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-sky-500 transition-colors whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-sky-500 transition-colors whitespace-nowrap"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Right: Validated Direct Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8"
              >
                <h3 className="font-display text-lg font-bold text-white">Send a Direct Message</h3>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Sharma"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                    />
                    {validation?.errors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-400">
                        {validation.errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                    />
                    {validation?.errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-400">
                        {validation.errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-300"
                  >
                    How can I help?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, infrastructure scope, or consulting needs..."
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                  {validation?.errors.message && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-400">
                      {validation.errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap"
                  >
                    Send Message
                  </button>
                  {submittedHref && (
                    <a
                      href={submittedHref}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:underline"
                    >
                      <span>Open in Mail Client</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                {submittedHref && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-300"
                  >
                    Message validated and prepared. You can open it directly in your mail client above.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Quiet Footer Bottom Bar */}
          <div className="mt-14 border-t border-slate-800 pt-6 text-center sm:text-left text-xs text-slate-400">
            <p>© 2026 {CONTACT_INFO.fullName} · {CONTACT_INFO.domain}</p>
          </div>
        </div>
      </footer>

      {/* Project Architecture Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-700 bg-[#111827] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-sky-400">
                  {activeProject.category} · {activeProject.stack}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{activeProject.summary}</p>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-semibold text-slate-400">
                Architecture &amp; Implementation Notes
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
                {activeProject.architecture.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
