import './TiltedCard.css';
import './OpenToWorkButton.css';
import './LogoLoop.css';

/**
 * =========================================================================
 * JAVASCRIPT PURO DO PORTFÓLIO (ZERO REACT / ZERO FRAMEWORKS PESADOS)
 * =========================================================================
 */

const TECH_LOGOS = [
  {
    title: 'Inteligência Artificial (IA)',
    color: '#38bdf8',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>'
  },
  {
    title: 'HTML5',
    color: '#E34F26',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"></path></svg>'
  },
  {
    title: 'CSS3',
    color: '#38bdf8',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>'
  },
  {
    title: 'JavaScript',
    color: '#F7DF1E',
    svg: '<svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"></path></svg>'
  },
  {
    title: 'TypeScript',
    color: '#3178C6',
    svg: '<svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63c.502.313 1.007.55 1.512.712.505.162 1.005.243 1.5.243.465 0 .87-.072 1.214-.216.343-.144.515-.433.515-.866a.98.98 0 0 0-.157-.539 1.65 1.65 0 0 0-.451-.46 3.553 3.553 0 0 0-.707-.392c-.276-.122-.584-.25-.924-.385a6.69 6.69 0 0 1-1.209-.616 3.844 3.844 0 0 1-.905-.751 2.977 2.977 0 0 1-.569-.922 3.314 3.314 0 0 1-.198-1.186c0-.598.117-1.119.352-1.564.234-.445.557-.817.968-1.115.411-.298.894-.52 1.448-.666.554-.146 1.151-.219 1.79-.219zm-11.883.237h5.276v2.177h-1.84v7.638H7.22v-7.638H5.383v-2.177z"></path></svg>'
  },
  {
    title: 'Python',
    color: '#38bdf8',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.044 1.044 0 1 1 0 2.088 1.044 1.044 0 0 1 0-2.088zM12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.044 1.044 0 1 1 0-2.088 1.044 1.044 0 0 1 0 2.088z"></path></svg>'
  },
  {
    title: 'React',
    color: '#61DAFB',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"></circle><ellipse cx="12" cy="12" rx="10" ry="4"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"></ellipse></svg>'
  },
  {
    title: 'Tailwind CSS',
    color: '#06B6D4',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"></path></svg>'
  },
  {
    title: 'Git',
    color: '#F05032',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"></path></svg>'
  },
  {
    title: 'GitHub',
    color: 'var(--texto-principal)',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>'
  },
  {
    title: 'Node.js',
    color: '#5FA04E',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339c.082.045.197.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.192-.137-.242l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.075 6.68C2.99 6.729 2.936 6.825 2.936 6.921v10.15c0 .097.054.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675c-.57-.329-.922-.945-.922-1.604V6.921c0-.659.353-1.275.922-1.603l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.57.329.924.944.924 1.603v10.15c0 .659-.354 1.273-.924 1.604l-8.794 5.078c-.28.163-.6.247-.925.247z"></path></svg>'
  },
  {
    title: 'Terminal & CLI',
    color: '#38bdf8',
    svg: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" x2="20" y1="19" y2="19"></line></svg>'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // =======================================================================
  // 1. BOTÃO "FALAR COMIGO" DO CABEÇALHO
  // =======================================================================
  const headerTalkBtn = document.getElementById('headerTalkBtn');
  if (headerTalkBtn) {
    headerTalkBtn.addEventListener('click', () => {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // =======================================================================
  // 2. BOTÃO INTERATIVO OPEN TO WORK
  // =======================================================================
  const otwContainer = document.getElementById('openToWorkContainer');
  if (otwContainer) {
    const setOtwOpen = (open) => {
      otwContainer.classList.toggle('is-open', open);
    };

    otwContainer.addEventListener('mouseenter', () => setOtwOpen(true));
    otwContainer.addEventListener('mouseleave', () => setOtwOpen(false));
    otwContainer.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      setOtwOpen(!otwContainer.classList.contains('is-open'));
    });

    const handleOutside = (e) => {
      if (!otwContainer.contains(e.target)) setOtwOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
  }

  // =======================================================================
  // 3. FAIXA DE ÍCONES DE TECNOLOGIAS (JS PURO)
  // =======================================================================
  const logoLoopRootEl = document.getElementById('logoLoopRoot');
  if (logoLoopRootEl) {
    const itemsHtml = TECH_LOGOS.map(
      (tech) => `
        <li class="logoloop__item" role="listitem">
          <span class="logoloop__node">
            <span class="tech-loop-standalone-icon" title="${tech.title}" style="color: ${tech.color};">
              ${tech.svg}
            </span>
          </span>
        </li>`
    ).join('');

    logoLoopRootEl.innerHTML = `
      <div class="loop-section-wrapper">
        <div class="logoloop logoloop--horizontal" style="width: 100%; --logoloop-gap: 46px; --logoloop-logoHeight: 30px;" role="region" aria-label="Linguagens e Tecnologias em Loop">
          <div class="logoloop__track">
            <ul class="logoloop__list" role="list">${itemsHtml}</ul>
          </div>
        </div>
      </div>`;
  }

  // =======================================================================
  // 4. CARREGAMENTO SOB DEMANDA DO WIDGET DO DISCORD
  // =======================================================================
  let discordMounted = false;
  async function mountDiscordWidgetLazy() {
    if (discordMounted) return;
    discordMounted = true;
    const discordProfileRootEl = document.getElementById('discordProfileRoot');
    if (!discordProfileRootEl) return;
    const mod = await import('./discordWidget.js');
    if (mod?.default) mod.default(discordProfileRootEl);
  }

  const contactSectionEl = document.getElementById('contato');
  if (contactSectionEl && 'IntersectionObserver' in window) {
    const contactObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          contactObserver.disconnect();
          mountDiscordWidgetLazy();
        }
      },
      { rootMargin: '550px 0px' }
    );
    contactObserver.observe(contactSectionEl);

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => mountDiscordWidgetLazy(), { timeout: 2200 });
    } else {
      setTimeout(mountDiscordWidgetLazy, 1800);
    }
  } else {
    mountDiscordWidgetLazy();
  }

  // =======================================================================
  // 5. ANIMAÇÃO DE MÁQUINA DE ESCREVER (TYPEWRITER EFFECT)
  // =======================================================================
  const typewriterEl = document.getElementById('typewriterText');
  if (typewriterEl) {
    const fullText = 'Olá, eu sou o Jonas.';
    if (prefersReducedMotion) {
      typewriterEl.innerHTML = 'Olá, eu sou o <span class="destaque-azul">Jonas</span>.';
    } else {
      let charIndex = 0;
      typewriterEl.textContent = '';

      function typeWriter() {
        if (charIndex < fullText.length) {
          typewriterEl.textContent += fullText.charAt(charIndex);
          charIndex++;
          setTimeout(typeWriter, 55);
        } else {
          typewriterEl.innerHTML = 'Olá, eu sou o <span class="destaque-azul">Jonas</span>.';
        }
      }

      setTimeout(typeWriter, 220);
    }
  }

  // =======================================================================
  // 6. COPIAR E-MAIL AO CLICAR NO ÍCONE DE COPIAR
  // =======================================================================
  const copyButtons = document.querySelectorAll('.js-copy-email');
  const toast = document.getElementById('toastNotice');

  copyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const email = button.getAttribute('data-email') || 'jonascontatotrabalho@gmail.com';

      navigator.clipboard.writeText(email).then(() => {
        const originalSvg = button.innerHTML;

        button.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
        button.classList.add('copied');

        if (toast) {
          toast.textContent = `E-mail "${email}" copiado com sucesso!`;
          toast.classList.add('show');
          setTimeout(() => {
            toast.classList.remove('show');
          }, 2500);
        }

        setTimeout(() => {
          button.innerHTML = originalSvg;
          button.classList.remove('copied');
        }, 2000);
      }).catch((err) => {
        console.error('Erro ao copiar e-mail:', err);
      });
    });
  });

  // =======================================================================
  // 7. DOCK DE NAVEGAÇÃO MOBILE (CARREGADA APENAS EM TELAS <= 992px)
  // =======================================================================
  const mobileDockRootEl = document.getElementById('mobileDockRoot');
  if (mobileDockRootEl) {
    let mobileDockMounted = false;
    const dockMql = window.matchMedia('(max-width: 992px)');
    const mountDock = async () => {
      if (mobileDockMounted || !dockMql.matches) return;
      mobileDockMounted = true;
      const mod = await import('./mobileDock.js');
      if (mod?.default) mod.default(mobileDockRootEl);
    };
    mountDock();
    if (dockMql.addEventListener) {
      dockMql.addEventListener('change', mountDock);
    }
  }

  // Scroll Spy para atualizar links do menu superior Desktop
  const desktopNavLinks = document.querySelectorAll('.main-nav .nav-link');
  if (desktopNavLinks.length > 0) {
    const desktopSectionIds = ['inicio', 'tecnologias', 'projetos', 'contato'];
    let scrollTicking = false;

    function setDesktopActive(id) {
      desktopNavLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    function updateDesktopNav() {
      scrollTicking = false;
      const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90;
      if (isNearBottom) {
        setDesktopActive('contato');
        return;
      }
      if (window.scrollY < 100) {
        setDesktopActive('inicio');
        return;
      }
      const triggerY = window.innerHeight * 0.42;
      let matched = 'inicio';
      for (const id of desktopSectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          matched = id;
        }
      }
      setDesktopActive(matched);
    }

    function onScroll() {
      if (!scrollTicking) {
        requestAnimationFrame(updateDesktopNav);
        scrollTicking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    updateDesktopNav();
  }

  // =======================================================================
  // 8. ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
  // =======================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const mobileThemeToggleBtn = document.getElementById('mobileThemeToggleBtn');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      console.warn('LocalStorage inacessível:', e);
    }
    window.dispatchEvent(new Event('themechange'));
  }

  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  }

  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
  if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);

  // =======================================================================
  // 9. REVELAÇÃO SUAVE AO ROLAR A PÁGINA
  // =======================================================================
  const revealElements = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -30px 0px',
      threshold: 0.08
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  // =======================================================================
  // 10. CARROSSEL LEVE DE TECNOLOGIAS (CSS TRANSITIONS NATIVAS)
  // =======================================================================
  const depthCarouselEl = document.getElementById('techDepthCarousel');
  const depthCards = document.querySelectorAll('.depth-carousel__card');
  const depthPrevBtn = document.getElementById('depthPrevBtn');
  const depthNextBtn = document.getElementById('depthNextBtn');
  const depthDotsContainer = document.getElementById('depthDots');

  if (depthCarouselEl && depthCards.length > 0) {
    const totalCards = depthCards.length;

    const cfg = {
      count: totalCards,
      cardWidth: 460,
      cardSpacing: 380
    };

    let pos = 0;
    let focusIndex = 0;
    let scale = 1;
    let dragData = null;

    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

    if (depthDotsContainer) {
      depthDotsContainer.innerHTML = '';
      for (let i = 0; i < totalCards; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `depth-carousel__dot${i === 0 ? ' is-active' : ''}`;
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ir para tecnologia ${i + 1}`);
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          setFocus(i);
        });
        depthDotsContainer.appendChild(dot);
      }
    }

    function updateDots(activeIdx) {
      if (!depthDotsContainer) return;
      const dots = depthDotsContainer.querySelectorAll('.depth-carousel__dot');
      dots.forEach((dot, i) => {
        if (i === activeIdx) {
          dot.classList.add('is-active');
          dot.setAttribute('aria-selected', 'true');
        } else {
          dot.classList.remove('is-active');
          dot.setAttribute('aria-selected', 'false');
        }
      });
    }

    function layout(currentPos) {
      const n = cfg.count;
      if (!n) return;

      for (let i = 0; i < n; i++) {
        const el = depthCards[i];
        if (!el) continue;

        let diff = (i - currentPos) % n;
        if (diff < -n / 2) diff += n;
        if (diff > n / 2) diff -= n;

        const absDiff = Math.abs(diff);

        if (absDiff > 1.25) {
          const offX = Math.round((diff > 0 ? 1 : -1) * cfg.cardSpacing * 1.35);
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.zIndex = '1';
          el.style.transform = `translate(-50%, -50%) scale(0.76) translateX(${offX}px)`;
          continue;
        }

        const tx = Math.round(diff * cfg.cardSpacing);
        const cardScale = scale * Math.max(0.76, 1 - absDiff * 0.14);
        const opacity = Math.max(0, 1 - absDiff * 0.32);
        const zi = Math.round(100 - absDiff * 30);

        el.style.transform = `translate(-50%, -50%) scale(${cardScale.toFixed(3)}) translateX(${tx}px)`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(zi);
        el.style.pointerEvents = absDiff < 1.1 ? 'auto' : 'none';
      }
    }

    function setFocus(rawIndex) {
      const n = cfg.count;
      if (!n) return;
      const idx = ((rawIndex % n) + n) % n;
      pos = idx;
      focusIndex = idx;
      depthCarouselEl.classList.remove('is-dragging');
      layout(pos);
      updateDots(idx);
    }

    function navigateBy(step) {
      setFocus(focusIndex + step);
    }

    let lastCarouselWidth = window.innerWidth;
    let carouselResizeTimer = null;

    function updateScale() {
      const w = depthCarouselEl.clientWidth;
      const isMobile = window.innerWidth <= 768;

      if (isMobile) {
        cfg.cardWidth = 265;
        cfg.cardSpacing = Math.min(w * 0.65, 230);
        scale = clamp((w - 24) / 290, 0.88, 1);
      } else {
        cfg.cardWidth = 460;
        cfg.cardSpacing = clamp(w * 0.33, 310, 390);
        scale = clamp(w / 1150, 0.85, 0.96);
      }
      layout(pos);
    }

    window.addEventListener('resize', () => {
      const currentW = window.innerWidth;
      if (currentW === lastCarouselWidth) return;
      lastCarouselWidth = currentW;
      clearTimeout(carouselResizeTimer);
      carouselResizeTimer = setTimeout(updateScale, 150);
    }, { passive: true });
    updateScale();

    depthCarouselEl.addEventListener('pointerdown', (e) => {
      const isTouch = e.pointerType === 'touch' || (window.innerWidth <= 1024 && e.pointerType !== 'mouse');
      if (!isTouch) return;
      if (e.target.closest('.depth-carousel__arrow, .depth-carousel__dot')) return;
      if (cfg.count < 2) return;
      dragData = {
        x: e.clientX,
        startPos: pos,
        lastX: e.clientX,
        lastT: performance.now(),
        v: 0,
        moved: false,
        id: e.pointerId
      };
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragData) return;
      const stepPx = Math.max(cfg.cardWidth * 0.45 * scale, 45);
      const dx = e.clientX - dragData.x;
      if (!dragData.moved && Math.abs(dx) > 4) {
        dragData.moved = true;
        depthCarouselEl.classList.add('is-dragging');
        try { depthCarouselEl.setPointerCapture(dragData.id); } catch (_) {}
      }
      if (!dragData.moved) return;
      const now = performance.now();
      const dt = Math.max(now - dragData.lastT, 1);
      dragData.v = (e.clientX - dragData.lastX) / dt;
      dragData.lastX = e.clientX;
      dragData.lastT = now;
      pos = dragData.startPos - dx / stepPx;
      layout(pos);
    });

    window.addEventListener('pointerup', () => {
      if (!dragData) return;
      depthCarouselEl.classList.remove('is-dragging');
      if (dragData.moved) {
        const stepPx = Math.max(cfg.cardWidth * 0.45 * scale, 45);
        const projected = pos - (dragData.v * 140) / stepPx;
        setFocus(Math.round(projected));
      }
      dragData = null;
    });

    window.addEventListener('pointercancel', () => {
      if (!dragData) return;
      depthCarouselEl.classList.remove('is-dragging');
      if (dragData.moved) {
        setFocus(Math.round(pos));
      }
      dragData = null;
    });

    depthCarouselEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateBy(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateBy(1);
      }
    });

    if (depthPrevBtn) {
      depthPrevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigateBy(-1);
      });
    }

    if (depthNextBtn) {
      depthNextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigateBy(1);
      });
    }

    depthCards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (dragData && dragData.moved) return;
        setFocus(idx);
      });
    });

    setFocus(0);
  }
});
