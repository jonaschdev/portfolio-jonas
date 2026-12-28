import {useState} from 'react';
import {NAV_LINKS, PROFILE, SITE_CONTENT, type ThemeMode} from '../data/portfolio';
import {CloseIcon, CodeSlashIcon, MenuIcon, MoonIcon, SunIcon} from './Icons';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({activeSection, theme, onToggleTheme}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="font-display inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[15px] font-bold tracking-tight text-[var(--fg)] transition-opacity duration-150 hover:opacity-80"
        >
          <CodeSlashIcon className="h-[17px] w-[17px] text-[var(--accent)]" />
          <span>{PROFILE.brand}</span>
        </a>

        <nav
          aria-label={SITE_CONTENT.navbar.mainNavAria}
          className="hidden h-full items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative inline-flex h-full shrink-0 items-center whitespace-nowrap text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[var(--fg)]'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent)] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? SITE_CONTENT.navbar.activateLight
                : SITE_CONTENT.navbar.activateDark
            }
            title={
              theme === 'dark'
                ? SITE_CONTENT.navbar.lightTitle
                : SITE_CONTENT.navbar.darkTitle
            }
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)]/70 text-[var(--muted)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            {theme === 'dark' ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen
                ? SITE_CONTENT.navbar.closeMenu
                : SITE_CONTENT.navbar.openMenu
            }
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)]/70 text-[var(--muted)] transition-colors duration-150 hover:text-[var(--fg)] md:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={SITE_CONTENT.navbar.mobileNavAria}
          className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-3 sm:px-6 md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--accent-soft)] font-medium text-[var(--fg)]'
                      : 'text-[var(--muted)] hover:bg-[var(--surface-alt)]/60 hover:text-[var(--fg)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
