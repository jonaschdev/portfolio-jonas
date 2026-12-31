import {useEffect, useState} from 'react';
import {DotGrid} from './components/DotGrid';
import { Analytics } from '@vercel/analytics/react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {THEME_COLORS, type ThemeMode} from './data/portfolio';
import {ContactSection} from './sections/ContactSection';
import {HeroSection} from './sections/HeroSection';
import {ProjectsSection} from './sections/ProjectsSection';
import {TechnologiesSection} from './sections/TechnologiesSection';

const SECTION_IDS = ['inicio', 'projetos', 'conhecimentos', 'contato'] as const;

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
      let current: string = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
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
        <HeroSection theme={theme} />
        <ProjectsSection theme={theme} />
        <TechnologiesSection theme={theme} />

        <div className="border-t border-[var(--border)]">
          <ContactSection theme={theme} />
          <Footer />
        </div>
      </main>
      <Analytics />
    </div>
  );
}