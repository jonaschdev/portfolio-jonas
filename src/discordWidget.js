// =========================================================================
// PERFIL DO DISCORD EM JAVASCRIPT PURO (LANYARD API & RICH PRESENCE)
// =========================================================================
const DISCORD_USER_ID = '1203410675674914896';
const DEFAULT_USERNAME = 'Nasu';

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

export default function mountDiscordWidget(container) {
  if (!container) return;

  let currentData = {
    username: DEFAULT_USERNAME,
    global_name: 'Jonas Chaves',
    status: 'offline',
    avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
    customStatus: '',
    activities: [],
    spotify: null
  };
  let isCopied = false;
  let copyResetTimer = null;

  // Estrutura estática externa do card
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

  // Header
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

  // Activity box
  const activityBox = createEl('div', 'discord-activity-box');
  widget.appendChild(activityBox);

  // Action row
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
    const tagToCopy = currentData.username || DEFAULT_USERNAME;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tagToCopy).catch(() => {});
    }
    isCopied = true;
    updateCopyBtn(true);

    const toast = document.getElementById('toastNotice');
    if (toast) {
      toast.textContent = `Discord @${tagToCopy} copiado!`;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }

    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      isCopied = false;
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
    usernameTagEl.textContent = `@${data.username || DEFAULT_USERNAME}`;

    const nodes = [];

    // Status row
    const statusRow = createEl('div', 'discord-status-row');
    const pulseDot = createEl('span', 'discord-pulse-indicator');
    pulseDot.style.backgroundColor = activeColor;
    statusRow.appendChild(pulseDot);
    statusRow.appendChild(createEl('span', 'discord-status-text', activeLabel));
    nodes.push(statusRow);

    // Custom status
    if (data.customStatus) {
      nodes.push(createEl('div', 'discord-custom-status', `"${data.customStatus}"`));
    }

    // Rich presence activities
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

    // Spotify live block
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
          { class: 'spotify-music-note-icon', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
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
        if (json.data.custom_status?.state) {
          const emoji = json.data.custom_status.emoji?.name || '';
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
          if (a.type === 4 || a.name?.toLowerCase() === 'spotify' || String(a.id || '').startsWith('spotify:')) {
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
            largeImage: getAssetUrl(a.application_id, a.assets?.large_image),
            smallImage: getAssetUrl(a.application_id, a.assets?.small_image)
          });
        }

        renderData({
          username: user.username,
          global_name: user.global_name || user.username,
          status,
          avatarUrl,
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
    } catch {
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
