import {type CSSProperties, useEffect, useState} from 'react';
import {ContactSection} from './components/ContactSection';
import {
  ArrowUpRightIcon,
  DatabaseIcon,
  DownloadIcon,
  GitHubIcon,
  LayoutIcon,
  LinkedInIcon,
} from './components/Icons';
import {AnimatedContent} from './components/AnimatedContent';
import {DotGrid} from './components/DotGrid';
import {FlipCard} from './components/FlipCard';
import {Navbar} from './components/Navbar';
import {ProjectsShowcase} from './components/ProjectsShowcase';
import {SpotlightCard} from './components/SpotlightCard';
import {TechGrid} from './components/TechGrid';
import {TechText} from './components/TechText';
import {
  FOCUS_ITEMS,
  PROFILE,
  SITE_CONTENT,
  THEME_COLORS,
  type ThemeMode,
} from './data/portfolio';

function getInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem('jonas-dev-theme') === 'light'
      ? 'light'
      : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [backAvatarSrc, setBackAvatarSrc] = useState<string>(
    PROFILE.avatarBackUrl,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');

    const palette = THEME_COLORS[theme];
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', palette.bg);
    }

    try {
      localStorage.setItem('jonas-dev-theme', theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = ['inicio', 'projetos', 'conhecimentos', 'contato'];
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const doc = document.documentElement;

      if (scrollY < 48) {
        setActiveSection((prev) => (prev === 'inicio' ? prev : 'inicio'));
        return;
      }

      if (scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        setActiveSection((prev) => (prev === 'contato' ? prev : 'contato'));
        return;
      }

      const probeLine = Math.min(window.innerHeight * 0.35, 280);
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeLine) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-150">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <DotGrid
          baseColor={THEME_COLORS[theme].dotBase}
          activeColor={THEME_COLORS[theme].dotActive}
          shape="circle"
          dotSize={2.4}
          gap={26}
          proximity={120}
          strength={0.55}
          bounce={0.42}
          tension={0.22}
          returnDuration={0.9}
          shockRadius={240}
          shockStrength={2.2}
          swell={0.35}
          stretch={0.2}
          glow={theme === 'dark' ? 0.14 : 0.08}
          fade={0.18}
          opacity={theme === 'dark' ? 0.48 : 0.45}
          intro={false}
          dpr={1.5}
        />
      </div>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="relative z-10">
        <section
          id="inicio"
          className="px-5 pb-16 pt-24 sm:px-6 sm:pb-22 sm:pt-28"
        >
          <h1 className="sr-only">
            {PROFILE.name} — {PROFILE.headlineTop} {PROFILE.headlineAccent}
          </h1>

          <div className="mx-auto max-w-6xl text-center">
            <p className="mb-1 text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase sm:mb-2">
              {PROFILE.headlineTop} {PROFILE.headlineAccent}
            </p>

            <div className="h-[104px] w-full sm:h-[136px] md:h-[168px] lg:h-[192px]">
              <TechText
                text={PROFILE.heroName}
                fontFamily="'Syne', 'Manrope', sans-serif"
                fontWeight={800}
                fontSize={220}
                letterSpacing={-0.02}
                align="center"
                color={THEME_COLORS[theme].fg}
                accentColor={THEME_COLORS[theme].accent}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                strokeWidth={1.6}
                specks={15}
                intro="none"
                clickKick
                guides={false}
              />
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-5xl border-t border-[var(--border)] pt-10 sm:mt-8 sm:pt-14">
            <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-12 lg:gap-16">
              <AnimatedContent
                trigger="mount"
                distance={16}
                duration={0.48}
                delay={0.04}
                stagger={0.05}
                className="flex flex-col text-left"
              >
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                  {PROFILE.aboutEyebrow}
                </p>

                <h2 className="mt-4 max-w-[30ch] font-display text-[1.4rem] leading-[1.3] font-bold tracking-[-0.025em] text-[var(--fg)] sm:text-[1.65rem] [text-wrap:balance]">
                  {PROFILE.aboutHeading}
                </h2>

                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className={`${
                      index === 0 ? 'mt-6' : 'mt-4'
                    } max-w-[48ch] text-[15px] leading-[1.72] text-[var(--muted)] sm:text-[15.5px]`}
                  >
                    {paragraph}
                  </p>
                ))}
              </AnimatedContent>

              <AnimatedContent
                trigger="mount"
                distance={18}
                duration={0.5}
                delay={0.1}
                className="flex flex-col items-center md:items-end"
              >
                <div className="flex w-full max-w-[340px] flex-col items-center">
                  <FlipCard
                    front={
                      <figure className="photo-face">
                        <img
                          src={PROFILE.avatarUrl}
                          alt={PROFILE.avatarAlt}
                          width={340}
                          height={340}
                          decoding="async"
                          fetchPriority="high"
                          className="h-full w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                        />
                        <figcaption className="photo-caption">
                          <span className="photo-name">
                            {PROFILE.avatarFrontLabel}
                          </span>
                        </figcaption>
                      </figure>
                    }
                    back={
                      <figure className="photo-face">
                        <img
                          src={backAvatarSrc}
                          alt={PROFILE.avatarBackAlt}
                          width={340}
                          height={340}
                          decoding="async"
                          onError={() => setBackAvatarSrc(PROFILE.avatarUrl)}
                          className="h-full w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                        />
                        <figcaption className="photo-caption">
                          <span className="photo-name">
                            {PROFILE.avatarBackLabel}
                          </span>
                        </figcaption>
                      </figure>
                    }
                    axis="y"
                    flipOnClick
                    draggable
                    tilt
                    tiltMax={10}
                    glare
                    glareOpacity={0.18}
                    hoverScale={1.025}
                    perspective={1100}
                    stiffness={170}
                    damping={20}
                    width={340}
                    height={340}
                    square
                    radius={16}
                    background={THEME_COLORS[theme].cardBg}
                    color={THEME_COLORS[theme].fg}
                    shadow
                    shadowColor="#000000"
                    shadowOpacity={theme === 'dark' ? 0.42 : 0.16}
                    ariaLabel={PROFILE.avatarAriaLabel}
                  />

                  <div className="mt-5 w-full space-y-2.5">
                    <a
                      href="#contato"
                      className="btn-primary min-h-11 w-full px-7 font-semibold"
                    >
                      <span className="btn-primary-label">
                        
                        <span>{SITE_CONTENT.hero.contactCta}</span>
                      </span>
                      <span aria-hidden="true" className="btn-primary-arrow right-4">
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </span>
                    </a>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline min-h-11 py-2.5"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                        <span>{SITE_CONTENT.hero.linkedinLabel}</span>
                      </a>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline min-h-11 py-2.5"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>{SITE_CONTENT.hero.githubLabel}</span>
                      </a>
                    </div>
                  </div>

                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFilename}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--fg)] hover:decoration-[var(--accent)]"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    <span>{SITE_CONTENT.hero.resumeCta}</span>
                  </a>
                </div>
              </AnimatedContent>
            </div>

            <div className="mt-12 sm:mt-16">
              <AnimatedContent
                distance={18}
                duration={0.46}
                stagger={0.06}
                threshold={0.08}
                className="grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                {FOCUS_ITEMS.map((item) => (
                  <SpotlightCard
                    key={item.id}
                    theme={theme}
                    restingBorder={false}
                    spotlightColor={THEME_COLORS[theme].accent}
                    intensity={theme === 'dark' ? 0.08 : 0.05}
                    borderGlow={theme === 'dark' ? 0.8 : 0.55}
                    spotlightSize={230}
                    softness={0.76}
                    proximity={65}
                    smoothing={0.28}
                    flare={false}
                    grain={0}
                    style={
                      {
                        '--spotlight-card-surface': 'var(--surface)',
                      } as CSSProperties
                    }
                    className="h-full"
                  >
                    <div className="flex h-full flex-col p-5 sm:p-6">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        {item.id === 'frontend' ? (
                          <LayoutIcon className="h-[18px] w-[18px]" />
                        ) : item.id === 'backend' ? (
                          <DatabaseIcon className="h-[18px] w-[18px]" />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]"
                          />
                        )}
                      </div>
                      <h3 className="mt-4 font-display text-[15px] font-semibold tracking-[-0.01em] text-[var(--fg)]">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted)]">
                        {item.value}
                      </p>
                    </div>
                  </SpotlightCard>
                ))}
              </AnimatedContent>
            </div>
          </div>
        </section>

        <section id="projetos" className="site-section">
          <AnimatedContent
            distance={16}
            duration={0.42}
            stagger={0.05}
            className="mb-10"
          >
            <p className="section-eyebrow">{SITE_CONTENT.projects.eyebrow}</p>
            <h2 className="section-title">{SITE_CONTENT.projects.heading}</h2>
          </AnimatedContent>

          <AnimatedContent distance={20} duration={0.48} delay={0.04}>
            <ProjectsShowcase theme={theme} />
          </AnimatedContent>
        </section>

        <section id="conhecimentos" className="site-section">
          <AnimatedContent
            distance={16}
            duration={0.42}
            stagger={0.05}
            className="mb-10"
          >
            <p className="section-eyebrow">{SITE_CONTENT.tech.eyebrow}</p>
            <h2 className="section-title">{SITE_CONTENT.tech.heading}</h2>
          </AnimatedContent>

          <AnimatedContent distance={20} duration={0.48} delay={0.04}>
            <TechGrid theme={theme} />
          </AnimatedContent>
        </section>

        <div className="border-t border-[var(--border)]">
          <ContactSection theme={theme} />

          <footer className="border-t border-[var(--border)] bg-[var(--surface)]/85 px-5 py-8 backdrop-blur-md sm:px-6">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-[var(--subtle)] sm:flex-row">
              <p>
                <span className="font-display font-semibold text-[var(--fg)]">
                  {PROFILE.brand}
                </span>{' '}
                — © {SITE_CONTENT.footer.year}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-[var(--fg)]"
                >
                  {SITE_CONTENT.footer.githubLabel}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-[var(--fg)]"
                >
                  {SITE_CONTENT.footer.linkedinLabel}
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="transition-colors duration-150 hover:text-[var(--fg)]"
                >
                  {SITE_CONTENT.footer.resumeLabel}
                </a>
                <a
                  href="#inicio"
                  className="transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  {SITE_CONTENT.footer.backToTop}
                </a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
