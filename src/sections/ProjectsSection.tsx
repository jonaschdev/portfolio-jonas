import {type CSSProperties, useEffect, useRef, useState} from 'react';
import {AnimatedContent} from '../components/AnimatedContent';
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GitHubIcon,
  UpcomingLayersIllustration,
} from '../components/Icons';
import {SpotlightCard} from '../components/SpotlightCard';
import {PROJECTS, SITE_CONTENT, type ThemeMode} from '../data/portfolio';

interface ProjectsSectionProps {
  theme: ThemeMode;
}

export function ProjectsSection({theme}: ProjectsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const project = PROJECTS[currentIndex];
  const hasScreenshots = Boolean(
    project.type === 'screenshot' && project.screenshots,
  );
  const isExpanded = expanded && hasScreenshots;

  const scheduleScroll = (expanding: boolean) => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    scrollTimerRef.current = window.setTimeout(
      () => {
        const el = containerRef.current;
        if (!el) return;

        const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';
        if (expanding) {
          const isTallerThanViewport =
            el.getBoundingClientRect().height > window.innerHeight - 108;
          el.scrollIntoView({
            behavior,
            block: isTallerThanViewport ? 'start' : 'center',
          });
        } else {
          el.scrollIntoView({
            behavior,
            block: 'nearest',
          });
        }
      },
      prefersReduced ? 0 : 180,
    );
  };

  const goTo = (index: number) => {
    const nextIndex = (index + PROJECTS.length) % PROJECTS.length;
    setCurrentIndex(nextIndex);
    setExpanded(false);
  };

  const handleToggleExpand = () => {
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);
    scheduleScroll(nextExpanded);
  };

  return (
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
        <div
          ref={containerRef}
          className="scroll-mt-24"
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') goTo(currentIndex - 1);
            if (event.key === 'ArrowRight') goTo(currentIndex + 1);
          }}
        >
          <SpotlightCard
            theme={theme}
            restingBorder={false}
            intensity={0}
            borderGlow={theme === 'dark' ? 0.36 : 0.26}
            spotlightSize={320}
            proximity={80}
            smoothing={0.3}
            flare={false}
            grain={0}
            style={{'--spotlight-card-surface': 'var(--surface)'} as CSSProperties}
          >
            {/* Modo recolhido: encolhe e desaparece suavemente ao expandir */}
            <div
              aria-hidden={isExpanded}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'invisible pointer-events-none grid-rows-[0fr] opacity-0'
                  : 'visible grid-rows-[1fr] opacity-100'
              }`}
            >
              <div className="overflow-hidden">
                <div className="relative w-full overflow-hidden">
                  <div
                    className="flex w-full items-stretch transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{transform: `translateX(-${currentIndex * 100}%)`}}
                  >
                    {PROJECTS.map((item, idx) => {
                      const itemHasScreenshots =
                        item.type === 'screenshot' && item.screenshots;

                      return (
                        <div
                          key={item.id}
                          className={`relative flex min-h-[320px] w-full shrink-0 flex-col items-center justify-between px-11 py-9 text-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[360px] sm:px-24 sm:py-11 ${
                            isExpanded ? 'scale-[0.985]' : 'scale-100'
                          }`}
                        >
                          {itemHasScreenshots && item.screenshots ? (
                            <>
                              <img
                                src={
                                  theme === 'dark'
                                    ? item.screenshots.dark
                                    : item.screenshots.light
                                }
                                alt=""
                                aria-hidden="true"
                                loading="lazy"
                                decoding="async"
                                className="pointer-events-none absolute inset-0 h-full w-full scale-[1.08] object-cover blur-[8px]"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-black/58 dark:bg-black/62"
                              />
                            </>
                          ) : (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[var(--surface-alt)]"
                            />
                          )}

                          <span
                            aria-hidden="true"
                            className={`absolute left-5 top-4 z-10 font-mono text-[11px] font-medium tabular-nums sm:left-6 sm:top-5 ${
                              itemHasScreenshots
                                ? 'text-white/60'
                                : 'text-[var(--subtle)]'
                            }`}
                          >
                            0{idx + 1} / 0{PROJECTS.length}
                          </span>

                          <div className="relative z-10 flex w-full max-w-xl flex-1 flex-col items-center justify-center">
                            {!itemHasScreenshots && (
                              <div className="mb-3.5 inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
                                <span className="text-[var(--accent)]">&lt;/&gt;</span>
                                {item.previewLabel && (
                                  <>
                                    <span>{item.previewLabel}</span>
                                    <span aria-hidden="true" className="divider-dot">
                                      ·
                                    </span>
                                  </>
                                )}
                                <span>{item.stack?.[item.stack.length - 1] ?? 'Code'}</span>
                              </div>
                            )}

                            <h3
                              className={`text-2xl font-bold tracking-tight sm:text-4xl ${
                                itemHasScreenshots ? 'text-white' : 'text-[var(--fg)]'
                              }`}
                            >
                              {item.title}
                            </h3>

                            {item.subtitle && itemHasScreenshots && (
                              <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-white/75 uppercase sm:text-xs">
                                {item.subtitle}
                              </p>
                            )}

                            <p
                              className={`mt-3.5 max-w-md text-[13.5px] leading-relaxed sm:mt-4 sm:text-[15px] ${
                                itemHasScreenshots
                                  ? 'text-white/85'
                                  : 'text-[var(--muted)]'
                              }`}
                            >
                              {item.summary}
                            </p>
                          </div>

                          <div className="relative z-10 mt-6 flex flex-col items-center">
                            {itemHasScreenshots ? (
                              <button
                                type="button"
                                onClick={handleToggleExpand}
                                aria-expanded={isExpanded}
                                className="btn-primary font-semibold"
                              >
                                {SITE_CONTENT.projects.expandCta}
                              </button>
                            ) : (
                              <div className="flex flex-col items-center gap-3">
                                <a
                                  href={item.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-outline"
                                >
                                  <GitHubIcon className="h-4 w-4" />
                                  <span>{SITE_CONTENT.projects.upcomingRepoCta}</span>
                                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--muted)]" />
                                </a>
                                <span className="text-xs font-medium tracking-wide text-[var(--accent)]">
                                  {SITE_CONTENT.projects.upcomingStatus}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Setas soltas (sem círculo em volta) com z-20 para nunca ficarem atrás do conteúdo */}
                  <button
                    type="button"
                    onClick={() => goTo(currentIndex - 1)}
                    aria-label={SITE_CONTENT.projects.prevAria}
                    className={`absolute left-1 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center transition-[transform,color,opacity] duration-150 hover:scale-110 sm:left-4 sm:h-12 sm:w-12 ${
                      hasScreenshots
                        ? 'text-white/80 hover:text-white'
                        : 'text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <ChevronLeftIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                  </button>

                  <button
                    type="button"
                    onClick={() => goTo(currentIndex + 1)}
                    aria-label={SITE_CONTENT.projects.nextAria}
                    className={`absolute right-1 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center transition-[transform,color,opacity] duration-150 hover:scale-110 sm:right-4 sm:h-12 sm:w-12 ${
                      hasScreenshots
                        ? 'text-white/80 hover:text-white'
                        : 'text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <ChevronRightIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                  </button>
                </div>
              </div>
            </div>

            {/* Modo expandido unificado: foto oficial + descrições */}
            <div
              aria-hidden={!isExpanded}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'visible grid-rows-[1fr] opacity-100'
                  : 'invisible pointer-events-none grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                {hasScreenshots && project.screenshots ? (
                  <div className="w-full bg-[var(--surface-alt)]">
                    <div
                      className={`relative w-full overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded ? 'scale-100' : 'scale-[0.985]'
                      }`}
                    >
                      <img
                        src={project.screenshots.dark}
                        alt={`Tela oficial do aplicativo ${project.title} em modo escuro`}
                        decoding="async"
                        aria-hidden={theme !== 'dark'}
                        className={`block h-auto w-full object-contain transition-opacity duration-300 ease-out ${
                          theme === 'dark'
                            ? 'relative z-10 opacity-100'
                            : 'pointer-events-none absolute inset-0 z-0 opacity-0'
                        }`}
                      />
                      <img
                        src={project.screenshots.light}
                        alt={`Tela oficial do aplicativo ${project.title} em modo claro`}
                        decoding="async"
                        aria-hidden={theme !== 'light'}
                        className={`block h-auto w-full object-contain transition-opacity duration-300 ease-out ${
                          theme === 'light'
                            ? 'relative z-10 opacity-100'
                            : 'pointer-events-none absolute inset-0 z-0 opacity-0'
                        }`}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex aspect-[21/9] w-full items-center justify-center bg-[var(--surface-alt)]">
                    <UpcomingLayersIllustration />
                  </div>
                )}

                <div
                  className={`border-t border-[var(--border)] p-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-7 ${
                    isExpanded
                      ? 'translate-y-0 opacity-100 delay-100'
                      : 'translate-y-3 opacity-0'
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--fg)] sm:text-2xl">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {project.subtitle}
                      </p>
                    )}
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
                      {project.summary}
                    </p>
                  </div>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mt-5 border-t border-[var(--border)] pt-5">
                      <h4 className="text-sm font-medium text-[var(--fg)]">
                        {SITE_CONTENT.projects.highlightsTitle}
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                    {project.stack && project.stack.length > 0 ? (
                      <p className="text-xs font-medium text-[var(--subtle)]">
                        {project.stack.join(' · ')}
                      </p>
                    ) : (
                      <span />
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleToggleExpand}
                        className="btn-soft px-5"
                      >
                        {SITE_CONTENT.projects.collapseCta}
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary gap-2 px-5 py-2"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>{SITE_CONTENT.projects.repoCta}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </footer>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Indicadores sempre fora e abaixo do card */}
          <div
            role="tablist"
            aria-label={SITE_CONTENT.projects.tablistAria}
            className="mt-4 flex items-center justify-center gap-2"
          >
            {PROJECTS.map((item, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Ver ${item.title}`}
                  onClick={() => goTo(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                    isSelected
                      ? 'w-6 bg-[var(--accent)]'
                      : 'w-1.5 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
