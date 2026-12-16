import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, FileText } from 'lucide-react';
import { HeroScene3D } from './components/HeroScene3D';
import { Navbar } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';
import { HERO_METRICS, RESUME_PDF_URL } from './data/portfolioData';
import { buildCanonicalUrl } from './utils/portfolioLogic';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('intro');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackTop, setShowBackTop] = useState<boolean>(false);

  // Ensure default dark theme & dynamic SEO canonical URL
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.lang = 'en';

    const dynamicCanonical = buildCanonicalUrl('https://jainilkhatri.vercel.app', window.location.pathname);
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', dynamicCanonical);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', dynamicCanonical);
    }
  }, []);

  // Scroll progress bar + active section scrollspy
  useEffect(() => {
    const sectionIds = ['intro', 'about', 'experience', 'projects', 'beyond', 'contact'];
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      setShowBackTop(window.scrollY > 420);

      let current = 'intro';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100">
      {/* Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-0.5 w-full origin-left bg-sky-500"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Navbar activeSection={activeSection} />

      <main>
        {/* === SPLIT-SCREEN 3D HERO === */}
        <section id="intro" aria-labelledby="hero-heading" className="py-12 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              {/* Left Column: Typography & Primary Actions */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-sky-400">
                  Ahmedabad, India · IT System &amp; Security Administrator
                </p>

                <h1
                  id="hero-heading"
                  className="mt-3 font-display text-4xl sm:text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-white text-balance"
                >
                  Securing Infrastructure.{' '}
                  <br />
                  Brewing{' '}
                  <br />
                  Coffee.
                </h1>

                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  I professionally tell people to restart their machines—except I actually know why
                  it broke. Managing hybrid Windows Servers, Sophos &amp; WatchGuard firewalls, RMM
                  automation, and 99.9% uptime SLAs.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                  >
                    <span>Explore Projects</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <a
                    href={RESUME_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-sky-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-4 w-4 text-sky-400" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive 3D SysAdmin Desk + Clickable Working Avatar */}
              <div className="lg:col-span-7">
                <HeroScene3D />
              </div>
            </div>

            {/* Full-Width 4-Column Metrics Strip directly below Hero Split */}
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-800 bg-[#111827] px-5 py-4"
                >
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === ABOUT, EXPERIENCE, PROJECTS, OFF-CLOCK & CONTACT === */}
        <PortfolioSections />
      </main>

      {/* Back to Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-[#111827] text-slate-100 shadow-lg hover:border-sky-500 hover:text-sky-400 transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
