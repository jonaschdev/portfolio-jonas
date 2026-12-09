/**
 * =========================================================================
 * PORTFÓLIO JONAS — JAVASCRIPT PURO (100% VANILLA JS, SEM IMPORTS/FRAMEWORKS)
 * Funciona direto no GitHub Pages, servidor local ou compilado pelo Vite.
 * =========================================================================
 */

(function () {
  'use strict';

  const DISCORD_USER_ID = '1203410675674914896';
  const DEFAULT_DISCORD_USERNAME = 'Nasu';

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

  const DOCK_SECTIONS = ['inicio', 'tecnologias', 'projetos', 'contato'];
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

  // Utilitários seguros para DOM
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function createSvg(width, height, viewBox, attrs, childrenHtml) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.setAttribute('viewBox', viewBox);
    Object.entries(attrs).forEach(([k, v]) => svg.setAttribute(k, String(v)));
    svg.innerHTML = childrenHtml;
    return svg;
  }

  function showToast(message, duration) {
    const toast = document.getElementById('toastNotice');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration || 2500);
  }

  // =======================================================================
  // WIDGET DO DISCORD (LANYARD API)
  // =======================================================================
  function initDiscordWidget(container) {
    if (!container) return;

    function getAssetUrl(appId, assetKey) {
      if (!assetKey) return null;
      if (assetKey.startsWith('spotify:')) {
        return `https://i.scdn.co/image/${assetKey.replace('spotify:', '')}`;
      }
      if (assetKey.startsWith('mp:external/')) {
        return `https://media.discordapp.net/${assetKey.replace('mp:', '')}`;
      }
      if (appId) {
        return `https://cdn.discordapp.com/app-assets/${appId}/${assetKey}.png`;
      }
      return null;
    }

    function getStatusColor(status) {
      switch (status) {
        case 'online': return '#22c55e';
        case 'idle': return '#eab308';
        case 'dnd': return '#ef4444';
        default: return '#64748b';
      }
    }

    function getStatusLabel(status) {
      switch (status) {
        case 'online': return 'Online no Discord';
        case 'idle': return 'Ausente';
        case 'dnd': return 'Não Perturbe';
        default: return 'Offline no momento';
      }
    }

    function buildCopySvg(copied) {
      if (copied) {
        return createSvg(
          15,
          15,
          '0 0 24 24',
          { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
          '<polyline points="20 6 9 17 4 12"></polyline>'
        );
      }
      return createSvg(
        15,
        15,
        '0 0 24 24',
        { fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
        '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>'
      );
    }

    let currentData = {
      username: DEFAULT_DISCORD_USERNAME,
      global_name: 'Jonas Chaves',
      status: 'offline',
      avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
      customStatus: '',
      activities: [],
      spotify: null
    };
    let copyResetTimer = null;

    const card = createEl('div', 'contact-card contact-card-discord');

    const badge = createEl('div', 'contact-card-badge discord-badge');
    badge.appendChild(
      createSvg(
        15,
        15,
        '0 0 24 24',
        { fill: 'currentColor', 'aria-hidden': 'true' },
        '<path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />'
      )
    );
    badge.appendChild(createEl('span', '', 'Meu Discord'));
    card.appendChild(badge);

    const widget = createEl('div', 'discord-profile-widget');

    const header = createEl('div', 'discord-widget-header');
    const avatarWrapper = createEl('div', 'discord-avatar-wrapper');

    const floatingNotes = createEl('div', 'discord-floating-notes');
    floatingNotes.setAttribute('aria-hidden', 'true');
    floatingNotes.style.display = 'none';
    floatingNotes.appendChild(createEl('span', 'floating-note note-1', '♪'));
    floatingNotes.appendChild(createEl('span', 'floating-note note-2', '♫'));
    floatingNotes.appendChild(createEl('span', 'floating-note note-3', '♬'));

    const avatarImg = createEl('img', 'discord-avatar-img');
    avatarImg.alt = 'Discord Avatar';
    avatarImg.loading = 'lazy';
    avatarImg.decoding = 'async';
    avatarImg.src = currentData.avatarUrl;

    const statusDot = createEl('span', 'discord-status-dot');

    avatarWrapper.appendChild(floatingNotes);
    avatarWrapper.appendChild(avatarImg);
    avatarWrapper.appendChild(statusDot);

    const userInfo = createEl('div', 'discord-user-info');
    const globalNameEl = createEl('span', 'discord-global-name', currentData.global_name);
    const usernameTagEl = createEl('span', 'discord-username-tag', `@${currentData.username}`);
    userInfo.appendChild(globalNameEl);
    userInfo.appendChild(usernameTagEl);

    header.appendChild(avatarWrapper);
    header.appendChild(userInfo);
    widget.appendChild(header);

    const activityBox = createEl('div', 'discord-activity-box');
    widget.appendChild(activityBox);

    const actionsRow = createEl('div', 'discord-actions-row');
    const copyBtn = createEl('button', 'nav-link discord-copy-btn');
    copyBtn.type = 'button';
    copyBtn.title = 'Copiar nome de usuário do Discord';
    const copyBtnText = createEl('span', '', 'Copiar Discord');

    function updateCopyBtn(copied) {
      copyBtn.className = `nav-link discord-copy-btn${copied ? ' copied' : ''}`;
      copyBtn.replaceChildren(buildCopySvg(copied), copyBtnText);
      copyBtnText.textContent = copied ? 'Tag Copiada!' : 'Copiar Discord';
    }
    updateCopyBtn(false);

    copyBtn.addEventListener('click', () => {
      const tagToCopy = currentData.username || DEFAULT_DISCORD_USERNAME;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tagToCopy).catch(() => {});
      }
      updateCopyBtn(true);
      showToast(`Discord @${tagToCopy} copiado!`, 3000);

      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        updateCopyBtn(false);
      }, 2000);
    });

    actionsRow.appendChild(copyBtn);
    widget.appendChild(actionsRow);
    card.appendChild(widget);

    container.replaceChildren(card);

    function renderData(data) {
      currentData = data;
      const isListeningSpotify = Boolean(data.spotify);
      const activeColor = isListeningSpotify ? '#1ed760' : getStatusColor(data.status);
      const activeLabel = isListeningSpotify ? 'Ouvindo Spotify' : getStatusLabel(data.status);

      avatarWrapper.classList.toggle('is-listening-music', isListeningSpotify);
      floatingNotes.style.display = isListeningSpotify ? '' : 'none';

      if (avatarImg.getAttribute('src') !== data.avatarUrl) {
        avatarImg.src = data.avatarUrl;
      }
      statusDot.style.backgroundColor = activeColor;
      statusDot.title = isListeningSpotify ? 'Ouvindo música no Spotify' : getStatusLabel(data.status);

      globalNameEl.textContent = data.global_name || 'Jonas Chaves';
      usernameTagEl.textContent = `@${data.username || DEFAULT_DISCORD_USERNAME}`;

      const nodes = [];

      const statusRow = createEl('div', 'discord-status-row');
      const pulseDot = createEl('span', 'discord-pulse-indicator');
      pulseDot.style.backgroundColor = activeColor;
      statusRow.appendChild(pulseDot);
      statusRow.appendChild(createEl('span', 'discord-status-text', activeLabel));
      nodes.push(statusRow);

      if (data.customStatus) {
        nodes.push(createEl('div', 'discord-custom-status', `"${data.customStatus}"`));
      }

      for (const act of data.activities || []) {
        const actEl = createEl('div', 'discord-rich-activity');
        if (act.largeImage) {
          const assetWrap = createEl('div', 'discord-activity-asset');
          const lgImg = createEl('img', 'discord-asset-img');
          lgImg.src = act.largeImage;
          lgImg.alt = act.name || 'Atividade';
          lgImg.loading = 'lazy';
          lgImg.decoding = 'async';
          assetWrap.appendChild(lgImg);

          if (act.smallImage) {
            const smImg = createEl('img', 'discord-asset-small');
            smImg.src = act.smallImage;
            smImg.alt = 'badge';
            smImg.loading = 'lazy';
            smImg.decoding = 'async';
            assetWrap.appendChild(smImg);
          }
          actEl.appendChild(assetWrap);
        } else {
          actEl.appendChild(createEl('span', 'discord-activity-icon', '🎮'));
        }

        const details = createEl('div', 'discord-activity-details');
        details.appendChild(createEl('span', 'discord-activity-title', act.name));
        if (act.details) details.appendChild(createEl('span', 'discord-activity-text', act.details));
        if (act.state) details.appendChild(createEl('span', 'discord-activity-subtext', act.state));
        actEl.appendChild(details);
        nodes.push(actEl);
      }

      if (data.spotify) {
        const sp = data.spotify;
        const spotifyUrl = sp.trackId
          ? `https://open.spotify.com/track/${encodeURIComponent(sp.trackId)}`
          : `https://open.spotify.com/search/${encodeURIComponent(`${sp.song} ${sp.artist}`)}`;

        const spLink = createEl('a', 'discord-spotify-rich discord-spotify-link');
        spLink.href = spotifyUrl;
        spLink.target = '_blank';
        spLink.rel = 'noopener noreferrer';
        spLink.title = `Ouvir "${sp.song}" no Spotify (Abre em nova guia)`;

        if (sp.albumArtUrl) {
          const artWrap = createEl('div', 'discord-spotify-art-wrapper');
          const artImg = createEl('img', 'discord-spotify-art');
          artImg.src = sp.albumArtUrl;
          artImg.alt = 'Album';
          artImg.loading = 'lazy';
          artImg.decoding = 'async';
          artWrap.appendChild(artImg);

          const playIcon = createEl('span', 'discord-spotify-hover-play');
          playIcon.setAttribute('aria-hidden', 'true');
          playIcon.appendChild(
            createSvg(12, 12, '0 0 24 24', { fill: 'currentColor' }, '<polygon points="5 3 19 12 5 21 5 3"></polygon>')
          );
          artWrap.appendChild(playIcon);
          spLink.appendChild(artWrap);
        } else {
          spLink.appendChild(createEl('span', 'discord-activity-icon', '🎵'));
        }

        const spDetails = createEl('div', 'discord-activity-details');
        const badgeRow = createEl('div', 'discord-spotify-badge-row');
        const spBadge = createEl('span', 'discord-spotify-badge');
        spBadge.appendChild(createEl('span', 'spotify-live-indicator'));
        spBadge.appendChild(document.createTextNode(' Ouvindo no Spotify'));
        badgeRow.appendChild(spBadge);
        badgeRow.appendChild(
          createSvg(
            14,
            14,
            '0 0 24 24',
            {
              class: 'spotify-music-note-icon',
              fill: 'none',
              stroke: 'currentColor',
              'stroke-width': '2.2',
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round',
              'aria-hidden': 'true'
            },
            '<path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle>'
          )
        );
        spDetails.appendChild(badgeRow);
        spDetails.appendChild(createEl('span', 'discord-activity-title discord-spotify-glowing-title', sp.song));
        spDetails.appendChild(createEl('span', 'discord-activity-text', `por ${sp.artist}`));

        spLink.appendChild(spDetails);
        nodes.push(spLink);
      }

      activityBox.replaceChildren(...nodes);
    }

    async function fetchDiscordProfile() {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
        const json = await res.json();

        if (json.success && json.data) {
          const user = json.data.discord_user;
          const status = json.data.discord_status || 'offline';
          const avatarUrl = user.avatar
            ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${user.avatar.startsWith('a_') ? 'gif' : 'png'}?size=256`
            : `https://cdn.discordapp.com/embed/avatars/${(BigInt(user.id) >> 22n) % 5n}.png`;

          let customStatusText = '';
          if (json.data.custom_status && json.data.custom_status.state) {
            const emoji = json.data.custom_status.emoji ? json.data.custom_status.emoji.name || '' : '';
            customStatusText = `${emoji} ${json.data.custom_status.state}`.trim();
          }

          let spotifyData = null;
          if (json.data.listening_to_spotify && json.data.spotify) {
            spotifyData = {
              trackId: json.data.spotify.track_id,
              song: json.data.spotify.song,
              artist: json.data.spotify.artist,
              album: json.data.spotify.album,
              albumArtUrl: json.data.spotify.album_art_url
            };
          }

          const rawActivities = json.data.activities || [];
          const seenActivities = new Set();
          const parsedActivities = [];

          for (const a of rawActivities) {
            if (a.type === 4 || (a.name && a.name.toLowerCase() === 'spotify') || String(a.id || '').startsWith('spotify:')) {
              continue;
            }
            const uniqueKey = `${a.name}-${a.details || ''}-${a.state || ''}`;
            if (seenActivities.has(uniqueKey)) continue;
            seenActivities.add(uniqueKey);

            parsedActivities.push({
              id: a.id || a.name,
              name: a.name,
              details: a.details,
              state: a.state,
              largeImage: getAssetUrl(a.application_id, a.assets && a.assets.large_image),
              smallImage: getAssetUrl(a.application_id, a.assets && a.assets.small_image)
            });
          }

          renderData({
            username: user.username,
            global_name: user.global_name || user.username,
            status: status,
            avatarUrl: avatarUrl,
            customStatus: customStatusText,
            activities: parsedActivities,
            spotify: spotifyData
          });
        } else {
          renderData({
            ...currentData,
            status: 'online',
            customStatus: 'Conectado ao Discord'
          });
        }
      } catch (_err) {
        renderData({
          ...currentData,
          status: 'online',
          customStatus: 'Disponível no Discord'
        });
      }
    }

    renderData(currentData);
    fetchDiscordProfile();

    setInterval(() => {
      if (!document.hidden) fetchDiscordProfile();
    }, 8000);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) fetchDiscordProfile();
    });
  }

  // =======================================================================
  // DOCK DE NAVEGAÇÃO MOBILE
  // =======================================================================
  function initMobileDock(container) {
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

      for (const id of DOCK_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          matchedId = id;
        }
      }
      return matchedId;
    }

    function handleScroll() {
      if (document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('dock-item')) {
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

  // =======================================================================
  // INICIALIZAÇÃO PRINCIPAL AO CARREGAR O DOM
  // =======================================================================
  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    // 1. Botão "Falar Comigo" do cabeçalho
    const headerTalkBtn = document.getElementById('headerTalkBtn');
    if (headerTalkBtn) {
      headerTalkBtn.addEventListener('click', () => {
        const contactEl = document.getElementById('contato');
        if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // 2. Botão interativo Open to Work
    const otwContainer = document.getElementById('openToWorkContainer');
    if (otwContainer) {
      const setOtwOpen = (open) => {
        otwContainer.classList.toggle('is-open', open);
      };

      otwContainer.addEventListener('mouseenter', () => setOtwOpen(true));
      otwContainer.addEventListener('mouseleave', () => setOtwOpen(false));
      otwContainer.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('a')) return;
        setOtwOpen(!otwContainer.classList.contains('is-open'));
      });

      const handleOutside = (e) => {
        if (!otwContainer.contains(e.target)) setOtwOpen(false);
      };
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('touchstart', handleOutside, { passive: true });
    }

    // 2.5. Inclinação 3D na foto de perfil apenas no PC / dispositivos com mouse
    const canUseMouseTilt =
      !prefersReducedMotion &&
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (canUseMouseTilt) {
      const tiltInner = document.querySelector('.tilted-card-inner');

      if (tiltInner) {
        let tiltRaf = null;
        let tiltRect = null;
        const maxDeg = 8;

        tiltInner.addEventListener('pointerenter', (e) => {
          if (e.pointerType !== 'mouse') return;
          tiltRect = tiltInner.getBoundingClientRect();
          tiltInner.classList.add('is-tilting');
        });

        tiltInner.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const clientX = e.clientX;
          const clientY = e.clientY;
          if (tiltRaf) return;

          tiltRaf = window.requestAnimationFrame(() => {
            tiltRaf = null;
            const rect = tiltRect || tiltInner.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const normX = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
            const normY = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
            const rotateY = (normX * 2 * maxDeg).toFixed(2);
            const rotateX = (-normY * 2 * maxDeg).toFixed(2);
            tiltInner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.025, 1.025, 1.025)`;
          });
        });

        tiltInner.addEventListener('pointerleave', () => {
          if (tiltRaf) {
            window.cancelAnimationFrame(tiltRaf);
            tiltRaf = null;
          }
          tiltRect = null;
          tiltInner.classList.remove('is-tilting');
          tiltInner.style.transform = '';
        });
      }
    }

    // 3. Faixa de ícones de tecnologias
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

    // 4. Carregamento sob demanda do widget do Discord
    let discordMounted = false;
    function mountDiscordWidgetOnce() {
      if (discordMounted) return;
      discordMounted = true;
      const discordProfileRootEl = document.getElementById('discordProfileRoot');
      if (discordProfileRootEl) initDiscordWidget(discordProfileRootEl);
    }

    const contactSectionEl = document.getElementById('contato');
    if (contactSectionEl && 'IntersectionObserver' in window) {
      const contactObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            contactObserver.disconnect();
            mountDiscordWidgetOnce();
          }
        },
        { rootMargin: '550px 0px' }
      );
      contactObserver.observe(contactSectionEl);

      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => mountDiscordWidgetOnce(), { timeout: 2200 });
      } else {
        setTimeout(mountDiscordWidgetOnce, 1800);
      }
    } else {
      mountDiscordWidgetOnce();
    }

    // 5. Efeito Typewriter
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

    // 6. Copiar e-mail
    const copyButtons = document.querySelectorAll('.js-copy-email');
    copyButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const email = button.getAttribute('data-email') || 'jonascontatotrabalho@gmail.com';
        if (!navigator.clipboard || !navigator.clipboard.writeText) return;

        navigator.clipboard.writeText(email).then(() => {
          const originalSvg = button.innerHTML;
          button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          `;
          button.classList.add('copied');
          showToast(`E-mail "${email}" copiado com sucesso!`, 2500);

          setTimeout(() => {
            button.innerHTML = originalSvg;
            button.classList.remove('copied');
          }, 2000);
        }).catch((err) => {
          console.error('Erro ao copiar e-mail:', err);
        });
      });
    });

    // 7. Dock de navegação mobile (montada apenas em telas <= 992px)
    const mobileDockRootEl = document.getElementById('mobileDockRoot');
    if (mobileDockRootEl) {
      let mobileDockMounted = false;
      const dockMql = window.matchMedia('(max-width: 992px)');
      const mountDock = () => {
        if (mobileDockMounted || !dockMql.matches) return;
        mobileDockMounted = true;
        initMobileDock(mobileDockRootEl);
      };
      mountDock();
      if (dockMql.addEventListener) {
        dockMql.addEventListener('change', mountDock);
      }
    }

    // Scroll Spy do menu desktop
    const desktopNavLinks = document.querySelectorAll('.main-nav .nav-link');
    if (desktopNavLinks.length > 0) {
      const desktopSectionIds = ['inicio', 'tecnologias', 'projetos', 'contato'];
      let scrollTicking = false;

      function setDesktopActive(id) {
        desktopNavLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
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

      window.addEventListener('scroll', () => {
        if (!scrollTicking) {
          requestAnimationFrame(updateDesktopNav);
          scrollTicking = true;
        }
      }, { passive: true });
      updateDesktopNav();
    }

    // 8. Alternância de tema (Claro / Escuro)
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
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    }

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);

    // 9. Revelação suave ao rolar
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

    // 10. Carrossel de Tecnologias
    const depthCarouselEl = document.getElementById('techDepthCarousel');
    const depthCards = document.querySelectorAll('.depth-carousel__card');
    const depthPrevBtn = document.getElementById('depthPrevBtn');
    const depthNextBtn = document.getElementById('depthNextBtn');
    const depthDotsContainer = document.getElementById('depthDots');

    if (depthCarouselEl && depthCards.length > 0) {
      const totalCards = depthCards.length;
      const cfg = { count: totalCards, cardWidth: 460, cardSpacing: 380 };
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
          dot.classList.toggle('is-active', i === activeIdx);
          dot.setAttribute('aria-selected', i === activeIdx ? 'true' : 'false');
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
        if (dragData.moved) setFocus(Math.round(pos));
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
})();
