import './Dock.css';

const SECTIONS = ['inicio', 'tecnologias', 'projetos', 'contato'];

const DOCK_ITEMS = [
  {
    id: 'inicio',
    label: 'Início',
    iconSvg:
      '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>'
  },
  {
    id: 'tecnologias',
    label: 'Linguagens',
    iconSvg:
      '<path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path>'
  },
  {
    id: 'projetos',
    label: 'Projetos',
    iconSvg:
      '<path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"></path><circle cx="13" cy="12" r="2"></circle><path d="M18 19c-2.8 0-5-2.2-5-5v8"></path><circle cx="20" cy="19" r="2"></circle>'
  },
  {
    id: 'contato',
    label: 'Contato',
    iconSvg:
      '<rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>'
  }
];

export default function mountMobileDock(container) {
  if (!container) return;

  let activeSection = 'inicio';
  let isClicking = false;
  let clickTimeout = null;
  let ticking = false;

  const wrapper = document.createElement('div');
  wrapper.className = 'mobile-dock-wrapper';

  const outer = document.createElement('div');
  outer.className = 'dock-outer';
  outer.style.height = '58px';

  const panel = document.createElement('div');
  panel.className = 'dock-panel';
  panel.style.height = '58px';
  panel.setAttribute('role', 'toolbar');
  panel.setAttribute('aria-label', 'Application dock');

  const itemElements = new Map();

  function setActive(id) {
    activeSection = id;
    itemElements.forEach((el, itemId) => {
      el.classList.toggle('active', itemId === activeSection);
    });
  }

  function scrollToSection(id) {
    setActive(id);
    isClicking = true;
    clearTimeout(clickTimeout);
    clickTimeout = setTimeout(() => {
      isClicking = false;
    }, 1000);

    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 64;
      const offsetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
    }
  }

  DOCK_ITEMS.forEach((item) => {
    const btn = document.createElement('div');
    btn.className = `dock-item${item.id === activeSection ? ' active' : ''}`;
    btn.style.width = '44px';
    btn.style.height = '44px';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-label', item.label);

    const iconWrap = document.createElement('div');
    iconWrap.className = 'dock-icon';
    iconWrap.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.iconSvg}</svg>`;

    btn.appendChild(iconWrap);

    btn.addEventListener('click', (e) => {
      if (e.currentTarget && typeof e.currentTarget.blur === 'function') {
        e.currentTarget.blur();
      }
      scrollToSection(item.id);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToSection(item.id);
      }
    });

    itemElements.set(item.id, btn);
    panel.appendChild(btn);
  });

  outer.appendChild(panel);
  wrapper.appendChild(outer);
  container.replaceChildren(wrapper);

  function detectActiveSection() {
    const scrollBottom = window.innerHeight + window.scrollY;
    const totalHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= totalHeight - 90) return 'contato';
    if (window.scrollY < 100) return 'inicio';

    const triggerY = window.innerHeight * 0.42;
    let matchedId = 'inicio';

    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= triggerY) {
        matchedId = id;
      }
    }
    return matchedId;
  }

  function handleScroll() {
    if (document.activeElement && document.activeElement.classList?.contains('dock-item')) {
      document.activeElement.blur();
    }
    if (isClicking || ticking) return;

    ticking = true;
    window.requestAnimationFrame(() => {
      setActive(detectActiveSection());
      ticking = false;
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll, { passive: true });
  handleScroll();
}
