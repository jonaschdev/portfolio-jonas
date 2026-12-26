import {useEffect, useState} from 'react';
import {ContactSection} from './components/ContactSection';
import {HeroCodeBackdrop} from './components/HeroCodeBackdrop';
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  TechIcon,
  UpcomingLayersIllustration,
} from './components/Icons';
import {Navbar} from './components/Navbar';
import {ProjectModal} from './components/ProjectModal';
import {
  PROFILE,
  PROJECTS,
  TECHNOLOGIES,
  type ProjectItem,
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0d0f0d' : '#f4f6f3');
    }

    try {
      localStorage.setItem('jonas-dev-theme', theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = ['inicio', 'projetos', 'conhecimentos', 'contato'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-150">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <section
          id="inicio"
          className="relative overflow-hidden px-5 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-18"
        >
          <HeroCodeBackdrop />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="hero-glow-bg relative mb-7 flex h-52 w-52 items-center justify-center rounded-full sm:h-60 sm:w-60">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.avatarAlt}
                width={156}
                height={156}
                decoding="async"
                fetchPriority="high"
                className="h-36 w-36 rounded-full border-[3px] border-[var(--accent-ring)] object-cover object-top transition-transform duration-200 ease-out hover:scale-[1.06] sm:h-[156px] sm:w-[156px]"
              />
            </div>

          <h1 className="max-w-2xl text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.12] font-bold tracking-tight [text-wrap:balance]">
            <span className="block text-[var(--fg)]">{PROFILE.headlineTop}</span>
            <span className="block text-[var(--accent)]">
              {PROFILE.headlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
            {PROFILE.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contato"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              Fale comigo
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--fg)] hover:decoration-[var(--accent)]"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            <span>Baixar currículo (PDF)</span>
          </a>

          <div className="mt-10 flex flex-col items-center gap-3.5">
            <span className="text-[11px] font-medium tracking-[0.16em] text-[var(--subtle)] uppercase">
              Conhecimentos
            </span>
            <ul
              aria-label="Tecnologias principais"
              className="flex flex-wrap items-center justify-center gap-5 text-[var(--muted)] sm:gap-6"
            >
              {TECHNOLOGIES.map((tech) => (
                <li key={tech.id} title={tech.name}>
                  <TechIcon id={tech.id} className="h-5 w-5" />
                  <span className="sr-only">{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </section>

        <section
          id="projetos"
          className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20"
        >
          <h2 className="mb-9 text-center text-sm font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            Projetos
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => {
              const isScreenshot =
                project.type === 'screenshot' && project.screenshots;

              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Abrir detalhes do projeto ${project.title}`}
                  className="group flex cursor-pointer flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-colors duration-150 hover:border-[var(--border-strong)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
                    {isScreenshot && project.screenshots ? (
                      <>
                        <img
                          src={
                            theme === 'dark'
                              ? project.screenshots.dark
                              : project.screenshots.light
                          }
                          alt={`Prévia do ${project.title} em modo ${
                            theme === 'dark' ? 'escuro' : 'claro'
                          }`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full scale-[1.06] object-cover blur-[6px]"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors duration-150 group-hover:bg-black/35 dark:bg-black/35 dark:group-hover:bg-black/45">
                          <span className="rounded-full border border-white/25 bg-black/55 px-4 py-1.5 text-xs font-medium tracking-wide text-white">
                            Ver captura completa
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <UpcomingLayersIllustration />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 px-2 pb-1.5 pt-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold text-[var(--fg)]">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="mt-0.5 truncate text-sm text-[var(--muted)]">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--muted)] transition-colors duration-150 group-hover:border-[var(--accent)] group-hover:text-[var(--fg)]"
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="conhecimentos"
          className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-6 sm:py-24"
        >
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.14em] text-[var(--subtle)] uppercase">
              Conhecimentos
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
              Tecnologias &amp; ferramentas
            </h2>
          </div>

          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3 lg:grid-cols-7">
            {TECHNOLOGIES.map((tech, index) => (
              <li
                key={tech.id}
                className={`flex flex-col items-center justify-center gap-3.5 bg-[var(--surface)] px-4 py-8 text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-alt)] sm:py-10 ${
                  index === TECHNOLOGIES.length - 1
                    ? 'col-span-2 sm:col-span-3 lg:col-span-1'
                    : ''
                }`}
              >
                <TechIcon id={tech.id} className="h-10 w-10" />
                <span className="text-sm font-medium tracking-tight text-[var(--fg)] sm:text-[15px]">
                  {tech.name}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="footer-stars-backdrop pointer-events-none absolute inset-0 opacity-[0.22] dark:opacity-[0.26]"
          />
          <div className="relative z-10">
            <ContactSection />

            <footer className="border-t border-[var(--border)] px-5 py-8 text-center">
              <p className="text-xs text-[var(--subtle)]">
                {PROFILE.brand} — © 2026
              </p>
            </footer>
          </div>
        </div>
      </main>

      <ProjectModal
        project={selectedProject}
        activeTheme={theme}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
