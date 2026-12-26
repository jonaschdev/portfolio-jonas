import {useEffect, useState} from 'react';
import type {ProjectItem, ThemeMode} from '../data/portfolio';
import {
  ArrowUpRightIcon,
  CloseIcon,
  GitHubIcon,
  MoonIcon,
  SunIcon,
  UpcomingLayersIllustration,
} from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
  activeTheme: ThemeMode;
  onClose: () => void;
}

export function ProjectModal({
  project,
  activeTheme,
  onClose,
}: ProjectModalProps) {
  const [previewMode, setPreviewMode] = useState<ThemeMode>(activeTheme);

  useEffect(() => {
    setPreviewMode(activeTheme);
  }, [activeTheme, project]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasScreenshots = project.type === 'screenshot' && project.screenshots;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-backdrop)] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
          <div>
            <h3
              id="project-modal-title"
              className="text-xl font-semibold tracking-tight text-[var(--fg)]"
            >
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-1 text-sm text-[var(--muted)]">
                {project.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto p-6">
          {hasScreenshots && project.screenshots ? (
            <div className="mb-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[var(--subtle)]">
                  Captura real do aplicativo
                </span>
                <div
                  role="group"
                  aria-label="Alternar captura entre modo escuro e modo claro"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewMode('dark')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                      previewMode === 'dark'
                        ? 'bg-[var(--surface)] text-[var(--fg)]'
                        : 'text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <MoonIcon className="h-3.5 w-3.5" />
                    <span>Escuro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('light')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                      previewMode === 'light'
                        ? 'bg-[var(--surface)] text-[var(--fg)]'
                        : 'text-[var(--muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <SunIcon className="h-3.5 w-3.5" />
                    <span>Claro</span>
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
                <img
                  src={
                    previewMode === 'dark'
                      ? project.screenshots.dark
                      : project.screenshots.light
                  }
                  alt={`Tela do aplicativo ${project.title} em modo ${
                    previewMode === 'dark' ? 'escuro' : 'claro'
                  }`}
                  decoding="async"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          ) : (
            <div className="mb-6 flex h-52 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
              <UpcomingLayersIllustration />
            </div>
          )}

          <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
            {project.summary}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <h4 className="text-sm font-medium text-[var(--fg)]">
                Recursos principais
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
            {project.stack && project.stack.length > 0 ? (
              <p className="text-xs text-[var(--subtle)]">
                {project.stack.join(' · ')}
              </p>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
              >
                Fechar
              </button>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Ver GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
