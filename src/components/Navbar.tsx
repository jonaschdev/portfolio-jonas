import {useEffect, useRef, useState} from 'react';
import {NAV_LINKS, PROFILE, SITE_CONTENT, type ThemeMode} from '../data/portfolio';
import {CloseIcon, CodeSlashIcon, MenuIcon, MoonIcon, SunIcon} from './Icons';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({activeSection, theme, onToggleTheme}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollY.current;

      const bar = progressRef.current;
      if (bar) {
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - window.innerHeight;
        const progress =
          maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }

      if (scrollY < 80) {
        setCollapsed(false);
      } else if (delta > 10) {
        setCollapsed(true);
        setMenuOpen(false);
      } else if (delta < -12) {
        setCollapsed(false);
      }

      lastScrollY.current = scrollY;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    lastScrollY.current = window.scrollY;
    updateScroll();
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const isExpanded = !collapsed || hovered || menuOpen;
  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((link) => link.id === activeSection),
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      {/* Barra fina colada no topo quando recolhida ao rolar para baixo */}
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        onMouseEnter={() => setHovered(true)}
        tabIndex={isExpanded ? -1 : 0}
        aria-hidden={isExpanded}
        aria-label={`Seção atual: ${NAV_LINKS[activeIndex].label}. Toque ou passe o mouse para abrir o menu`}
        className={`fixed inset-x-0 top-0 z-40 flex h-5 w-full cursor-pointer items-start transition-opacity duration-200 ${
          isExpanded
            ? 'pointer-events-none opacity-0'
            : 'pointer-events-auto opacity-100 delay-100'
        }`}
      >
        <span className="relative block h-[3px] w-full overflow-hidden bg-[var(--border)]/65 backdrop-blur-sm">
          {/* Divisórias discretas das seções */}
          <span
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-4"
          >
            {NAV_LINKS.map((link, idx) => (
              <span
                key={link.id}
                className={`h-full transition-colors duration-300 ${
                  idx < activeIndex ? 'bg-[var(--accent)]/25' : ''
                } ${idx > 0 ? 'border-l border-[var(--bg)]/70' : ''}`}
              />
            ))}
          </span>

          {/* Barrinha verde deslizando de seção em seção */}
          <span
            aria-hidden="true"
            style={{
              width: `${100 / NAV_LINKS.length}%`,
              transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
            }}
            className="block h-full bg-[var(--accent)] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </span>
      </button>

      {/* Navbar flutuante com efeito de desfoque */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`mx-auto max-w-5xl px-4 pt-3.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 sm:pt-4 ${
          isExpanded
            ? 'translate-y-0 opacity-100'
            : '-translate-y-[calc(100%+12px)] opacity-0'
        }`}
      >
        <div
          aria-hidden={!isExpanded}
          className={`relative flex h-14 items-center justify-between gap-4 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-4 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-6 ${
            isExpanded ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            tabIndex={isExpanded ? 0 : -1}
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
                  tabIndex={isExpanded ? 0 : -1}
                  className={`relative inline-flex h-full shrink-0 items-center whitespace-nowrap text-sm transition-colors duration-150 ${
                    isActive
                      ? 'font-medium text-[var(--fg)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--accent)] transition-opacity duration-200 ${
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
              tabIndex={isExpanded ? 0 : -1}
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
              tabIndex={isExpanded ? 0 : -1}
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

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 h-[1.5px] overflow-hidden opacity-75"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-[var(--accent)]"
            />
          </div>
        </div>

        {menuOpen && isExpanded && (
          <nav
            aria-label={SITE_CONTENT.navbar.mobileNavAria}
            className="pointer-events-auto mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 p-2 shadow-lg backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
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
      </div>
    </header>
  );
}
