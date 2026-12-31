import {PROFILE, SITE_CONTENT} from '../data/portfolio';

export function Footer() {
  return (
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
  );
}
