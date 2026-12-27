import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {type CSSProperties, type FormEvent, useEffect, useRef, useState} from 'react';
import {PROFILE, type ThemeMode} from '../data/portfolio';
import {AnimatedContent} from './AnimatedContent';
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  CopyIcon,
  DownloadIcon,
} from './Icons';
import {SpotlightCard} from './SpotlightCard';

type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline';
type EmailCardView = 'default' | 'compose' | 'ready';

interface LanyardActivityAssets {
  large_image?: string;
  large_text?: string;
  small_image?: string;
  small_text?: string;
}

interface LanyardActivity {
  name: string;
  type: number;
  application_id?: string;
  state?: string;
  details?: string;
  assets?: LanyardActivityAssets;
}

interface LanyardSpotify {
  track_id?: string;
  song?: string;
  artist?: string;
  album?: string;
  album_art_url?: string;
}

interface ActivityDisplay {
  id: string;
  label: string;
  detail: string | null;
  imageUrl: string | null;
  imageAlt: string;
  smallImageUrl: string | null;
  url: string | null;
}

interface DiscordPresence {
  username: string;
  displayName: string;
  avatarUrl: string;
  status: DiscordStatus;
  activities: ActivityDisplay[];
  customStatus: string | null;
  guildTag: string | null;
}

interface DiscordProfileExtra {
  bannerUrl: string | null;
  bannerColor: string | null;
  avatarDecorationUrl: string | null;
  guildTag: string | null;
}

const STATUS_META: Record<DiscordStatus, {label: string; dotClass: string}> = {
  online: {label: 'Online', dotClass: 'bg-[#23a55a]'},
  idle: {label: 'Ausente', dotClass: 'bg-[#f0b232]'},
  dnd: {label: 'Não perturbar', dotClass: 'bg-[#f23f43]'},
  offline: {label: 'Offline', dotClass: 'bg-[#80848e]'},
};

function DiscordStatusBadge({status}: {status: DiscordStatus}) {
  return (
    <span
      aria-hidden="true"
      className="absolute right-0 bottom-0 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[var(--surface)]"
    >
      {status === 'online' ? (
        <span className="h-[14px] w-[14px] rounded-full bg-[#23a55a]" />
      ) : status === 'idle' ? (
        <svg viewBox="0 0 16 16" className="h-[14px] w-[14px]">
          <circle cx="8" cy="8" r="8" fill="#f0b232" />
          <circle cx="4.8" cy="4.8" r="5" fill="var(--surface)" />
        </svg>
      ) : status === 'dnd' ? (
        <span className="flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#f23f43]">
          <span className="h-[2.6px] w-[8px] rounded-full bg-[var(--surface)]" />
        </span>
      ) : (
        <span className="h-[14px] w-[14px] rounded-full border-[3.2px] border-[#80848e] bg-[var(--surface)]" />
      )}
    </span>
  );
}

function resolveAssetUrl(
  asset: string | undefined,
  applicationId: string | undefined,
): string | null {
  if (!asset) return null;
  if (asset.startsWith('mp:')) {
    return `https://media.discordapp.net/${asset.slice(3)}`;
  }
  if (asset.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${asset.slice(8)}`;
  }
  if (asset.startsWith('http://') || asset.startsWith('https://')) {
    return asset;
  }
  if (applicationId) {
    return `https://cdn.discordapp.com/app-assets/${applicationId}/${asset}.png`;
  }
  return null;
}

function parsePresenceActivities(
  rawActivities: LanyardActivity[],
  spotify: LanyardSpotify | null | undefined,
): {activities: ActivityDisplay[]; customStatus: string | null} {
  const items: ActivityDisplay[] = [];

  const mainActivities = rawActivities.filter(
    (item) => item.type === 0 || item.type === 1 || item.type === 3,
  );

  for (const act of mainActivities) {
    const prefix =
      act.type === 1 ? 'Transmitindo' : act.type === 3 ? 'Assistindo' : 'Jogando';
    const largeUrl = resolveAssetUrl(
      act.assets?.large_image,
      act.application_id,
    );
    const smallUrl = resolveAssetUrl(
      act.assets?.small_image,
      act.application_id,
    );
    const fallbackUrl = !largeUrl && smallUrl ? smallUrl : largeUrl;

    items.push({
      id: `act-${act.application_id || act.name}`,
      label: `${prefix} ${act.name}`,
      detail: [act.details, act.state].filter(Boolean).join(' · ') || null,
      imageUrl: fallbackUrl,
      imageAlt: act.assets?.large_text || act.name,
      smallImageUrl: fallbackUrl === largeUrl ? smallUrl : null,
      url: null,
    });
  }

  if (spotify?.song) {
    items.push({
      id: 'spotify',
      label: spotify.song,
      detail: spotify.artist ? `Spotify · ${spotify.artist}` : 'Ouvindo no Spotify',
      imageUrl: spotify.album_art_url || null,
      imageAlt: spotify.album
        ? `Capa do álbum ${spotify.album}`
        : `Capa de ${spotify.song}`,
      smallImageUrl: null,
      url: spotify.track_id
        ? `https://open.spotify.com/track/${encodeURIComponent(spotify.track_id)}`
        : null,
    });
  } else {
    const listening = rawActivities.find((item) => item.type === 2);
    if (listening) {
      const largeUrl = resolveAssetUrl(
        listening.assets?.large_image,
        listening.application_id,
      );
      items.push({
        id: `listen-${listening.name}`,
        label: listening.details || `Ouvindo ${listening.name}`,
        detail: listening.state || listening.name,
        imageUrl: largeUrl,
        imageAlt: listening.assets?.large_text || listening.name,
        smallImageUrl: null,
        url: null,
      });
    }
  }

  const custom = rawActivities.find((item) => item.type === 4 && item.state);

  return {
    activities: items.slice(0, 2),
    customStatus: custom?.state || null,
  };
}

function intToHexColor(color: number | null | undefined): string | null {
  if (typeof color !== 'number' || !Number.isFinite(color)) return null;
  return `#${Math.max(0, Math.min(0xffffff, Math.round(color)))
    .toString(16)
    .padStart(6, '0')}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function ActivityRow({item}: {item: ActivityDisplay}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [smallFailed, setSmallFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setSmallFailed(false);
  }, [item.imageUrl, item.smallImageUrl]);

  const content = (
    <>
      {item.imageUrl && !imgFailed && (
        <div className="relative h-11 w-11 shrink-0">
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-11 w-11 rounded-lg border border-[var(--border)] object-cover"
          />
          {item.smallImageUrl && !smallFailed && (
            <img
              src={item.smallImageUrl}
              alt=""
              width={18}
              height={18}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setSmallFailed(true)}
              className="absolute -right-1 -bottom-1 h-[18px] w-[18px] rounded-full border-2 border-[var(--surface-alt)] bg-[var(--surface)] object-cover"
            />
          )}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold text-[var(--fg)]">
          {item.label}
        </p>
        {item.detail && (
          <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
            {item.detail}
          </p>
        )}
      </div>

      {item.url && (
        <ArrowUpRightIcon
          className="h-4 w-4 shrink-0 text-[var(--subtle)] transition-colors duration-150 group-hover:text-[var(--accent)]"
        />
      )}
    </>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvir ${item.label} no Spotify`}
        className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/80 p-2.5 transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]/80"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/80 p-2.5">
      {content}
    </div>
  );
}

export function ContactSection({theme}: {theme: ThemeMode}) {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [emailView, setEmailView] = useState<EmailCardView>('default');
  const [senderName, setSenderName] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [presence, setPresence] = useState<DiscordPresence | null>(null);
  const [profileExtra, setProfileExtra] = useState<DiscordProfileExtra>({
    bannerUrl: null,
    bannerColor: null,
    avatarDecorationUrl: null,
    guildTag: null,
  });
  const [remoteBannerFailed, setRemoteBannerFailed] = useState(false);
  const [localBannerFailed, setLocalBannerFailed] = useState(false);
  const [decorationFailed, setDecorationFailed] = useState(false);

  useEffect(() => {
    const userId = PROFILE.discord.userId.trim();
    if (!userId) return;

    let cancelled = false;

    const loadPresence = async () => {
      try {
        const response = await fetch(
          `https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`,
        );
        if (!response.ok) return;
        const payload = await response.json();
        const data = payload?.data;
        if (!data || cancelled) return;

        const user = data.discord_user;
        const avatarUrl = user?.avatar
          ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${
              user.avatar.startsWith('a_') ? 'gif' : 'png'
            }?size=256`
          : PROFILE.avatarUrl;

        const {activities, customStatus} = parsePresenceActivities(
          Array.isArray(data.activities) ? data.activities : [],
          data.spotify,
        );

        const rawStatus = data.discord_status;
        const status: DiscordStatus =
          rawStatus === 'online' ||
          rawStatus === 'idle' ||
          rawStatus === 'dnd' ||
          rawStatus === 'offline'
            ? rawStatus
            : 'offline';

        const guildTag =
          user?.primary_guild?.tag || user?.clan?.tag || null;

        setPresence({
          username: user?.username || PROFILE.discord.username,
          displayName:
            user?.global_name || user?.username || PROFILE.discord.username,
          avatarUrl,
          status,
          activities,
          customStatus,
          guildTag: typeof guildTag === 'string' ? guildTag : null,
        });
      } catch {
        // fallback stays clean without throwing
      }
    };

    const loadProfileMeta = async () => {
      try {
        const response = await fetch(
          `https://japi.rest/discord/v1/user/${encodeURIComponent(userId)}`,
        );
        if (!response.ok) return;
        const payload = await response.json();
        const data = payload?.data;
        if (!data || cancelled) return;

        const rawBannerHash: string | undefined = data.banner;
        const bannerUrl: string | null =
          typeof data.bannerURL === 'string' && data.bannerURL
            ? `${data.bannerURL}${data.bannerURL.includes('?') ? '&' : '?'}size=600`
            : rawBannerHash
              ? `https://cdn.discordapp.com/banners/${encodeURIComponent(userId)}/${rawBannerHash}.${
                  rawBannerHash.startsWith('a_') ? 'gif' : 'png'
                }?size=600`
              : null;

        const bannerColor: string | null =
          (typeof data.banner_color === 'string' && data.banner_color) ||
          intToHexColor(data.accent_color) ||
          null;

        const decoAsset: string | undefined = data.avatar_decoration_data?.asset;
        const avatarDecorationUrl = decoAsset
          ? `https://cdn.discordapp.com/avatar-decoration-presets/${decoAsset}.png?size=160&passthrough=true`
          : null;

        const guildTag =
          data.primary_guild?.tag || data.clan?.tag || null;

        setRemoteBannerFailed(false);
        setDecorationFailed(false);
        setProfileExtra({
          bannerUrl,
          bannerColor,
          avatarDecorationUrl,
          guildTag: typeof guildTag === 'string' ? guildTag : null,
        });
      } catch {
        // optional enhancement; stays silent when unavailable
      }
    };

    void loadPresence();
    void loadProfileMeta();
    const interval = window.setInterval(loadPresence, 60_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  const discordUsername = presence?.username || PROFILE.discord.username;
  const discordDisplayName = presence?.displayName || PROFILE.name;
  const discordAvatar = presence?.avatarUrl || PROFILE.avatarUrl;
  const statusInfo = presence ? STATUS_META[presence.status] : null;
  const guildTag = presence?.guildTag || profileExtra.guildTag;

  const activeBannerSrc =
    profileExtra.bannerUrl && !remoteBannerFailed
      ? profileExtra.bannerUrl
      : !localBannerFailed
        ? PROFILE.discord.bannerUrl
        : null;

  const handleBannerError = () => {
    if (activeBannerSrc === profileExtra.bannerUrl) {
      setRemoteBannerFailed(true);
    } else {
      setLocalBannerFailed(true);
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyText(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyDiscord = async () => {
    const ok = await copyText(discordUsername);
    if (ok) {
      setCopiedDiscord(true);
      window.setTimeout(() => setCopiedDiscord(false), 2000);
    }
  };

  const trimmedName = senderName.trim();
  const trimmedSubject = emailSubject.trim();
  const trimmedMessage = emailMessage.trim();
  const resolvedSubject =
    trimmedSubject ||
    (trimmedName
      ? `Contato de ${trimmedName} pelo portfólio`
      : 'Contato pelo portfólio');
  const resolvedBody = trimmedName
    ? `${trimmedMessage}\n\n—\n${trimmedName}`
    : trimmedMessage;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    resolvedSubject,
  )}&body=${encodeURIComponent(resolvedBody)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email,
  )}&su=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(
    resolvedBody,
  )}`;

  const handleOpenCompose = () => {
    setFormError(null);
    setEmailView('compose');
    window.setTimeout(() => {
      nameInputRef.current?.focus({preventScroll: true});
    }, 240);
  };

  const handleSubmitEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmedName) {
      setFormError('Informe seu nome para continuar.');
      return;
    }
    if (!trimmedMessage) {
      setFormError('Escreva uma mensagem antes de enviar.');
      return;
    }

    setFormError(null);
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setEmailView('ready');
  };

  const handleCopyDraft = async () => {
    const fullText = `Para: ${PROFILE.email}\nAssunto: ${resolvedSubject}\n\n${resolvedBody}`;
    const ok = await copyText(fullText);
    if (ok) {
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    }
  };

  const handleResetEmailCard = () => {
    setEmailView('default');
    setFormError(null);
    setSenderName('');
    setEmailSubject('');
    setEmailMessage('');
    setCopiedDraft(false);
  };

  const cardTransition = prefersReducedMotion
    ? {duration: 0}
    : {duration: 0.22, ease: [0.22, 1, 0.36, 1] as const};

  return (
    <section
      id="contato"
      className="mx-auto max-w-5xl scroll-mt-20 px-5 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24"
    >
      <AnimatedContent
        distance={16}
        duration={0.42}
        stagger={0.05}
        className="mb-8"
      >
        <p className="text-xs font-medium tracking-[0.14em] text-[var(--subtle)] uppercase">
          Contato
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
          Vamos conversar?
        </h2>
      </AnimatedContent>

      <AnimatedContent
        distance={20}
        duration={0.48}
        stagger={0.07}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <SpotlightCard
          theme={theme}
          restingBorder={false}
          intensity={0}
          borderGlow={theme === 'dark' ? 0.36 : 0.26}
          spotlightSize={300}
          proximity={80}
          smoothing={0.3}
          flare={false}
          grain={0}
          style={{'--spotlight-card-surface': 'var(--surface)'} as CSSProperties}
          className="h-full"
        >
          <div
            className="flex h-full flex-col justify-between p-6 sm:p-7"
            onKeyDown={(event) => {
              if (event.key === 'Escape' && emailView === 'compose') {
                setEmailView('default');
                setFormError(null);
              }
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {emailView === 'default' && (
                <motion.div
                  key="email-default"
                  initial={
                    prefersReducedMotion ? false : {opacity: 0, y: 10, scale: 0.985}
                  }
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : {opacity: 0, y: -8, scale: 0.985}
                  }
                  transition={cardTransition}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[var(--subtle)] uppercase">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-display mt-3 block break-all text-xl font-bold tracking-tight text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)] sm:text-[22px]"
                    >
                      {PROFILE.email}
                    </a>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleOpenCompose}
                        className="group relative inline-flex min-h-10 cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                      >
                        <span className="inline-flex items-center gap-2 transition-[translate] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-3">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-white/85 transition-opacity duration-200 ease-out group-hover:opacity-0"
                          />
                          <span>Enviar e-mail</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3 inline-flex translate-x-2 items-center opacity-0 transition-[translate,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
                        >
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
                      >
                        {copiedEmail ? (
                          <>
                            <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                            <span>Copiado!</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon className="h-4 w-4 text-[var(--muted)]" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--muted)]">
                    <a
                      href={PROFILE.resumeUrl}
                      download={PROFILE.resumeFilename}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)]"
                    >
                      <DownloadIcon className="h-4 w-4" />
                      <span>Baixar currículo (PDF)</span>
                    </a>
                    <span aria-hidden="true" className="text-[var(--subtle)]">
                      ·
                    </span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--fg)]"
                    >
                      LinkedIn
                    </a>
                    <span aria-hidden="true" className="text-[var(--subtle)]">
                      ·
                    </span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--fg)]"
                    >
                      GitHub
                    </a>
                  </div>
                </motion.div>
              )}

              {emailView === 'compose' && (
                <motion.form
                  key="email-compose"
                  onSubmit={handleSubmitEmail}
                  noValidate
                  initial={
                    prefersReducedMotion ? false : {opacity: 0, y: 10, scale: 0.985}
                  }
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : {opacity: 0, y: -8, scale: 0.985}
                  }
                  transition={cardTransition}
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium tracking-[0.12em] text-[var(--subtle)] uppercase">
                        E-mail
                      </p>
                      <h3 className="font-display mt-1 text-lg font-bold tracking-tight text-[var(--fg)]">
                        Escreva sua mensagem
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setEmailView('default');
                        setFormError(null);
                      }}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
                    >
                      <ChevronLeftIcon className="h-3.5 w-3.5" />
                      <span>Voltar</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1 block text-xs font-medium text-[var(--muted)]"
                        >
                          Seu nome
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          maxLength={80}
                          required
                          value={senderName}
                          onChange={(event) => {
                            setSenderName(event.target.value);
                            if (formError) setFormError(null);
                          }}
                          placeholder="Como posso te chamar?"
                          className="w-full rounded-xl border border-[var(--fg)]/[0.08] bg-[var(--surface-alt)]/90 px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--surface-alt)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="mb-1 block text-xs font-medium text-[var(--muted)]"
                        >
                          Assunto
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          maxLength={120}
                          value={emailSubject}
                          onChange={(event) => setEmailSubject(event.target.value)}
                          placeholder="Ex.: Projeto ou vaga"
                          className="w-full rounded-xl border border-[var(--fg)]/[0.08] bg-[var(--surface-alt)]/90 px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--surface-alt)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1 block text-xs font-medium text-[var(--muted)]"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        maxLength={2000}
                        required
                        value={emailMessage}
                        onChange={(event) => {
                          setEmailMessage(event.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="Conte rapidamente sobre sua ideia, projeto ou oportunidade..."
                        className="w-full resize-none rounded-xl border border-[var(--fg)]/[0.08] bg-[var(--surface-alt)]/90 px-3.5 py-2 text-sm leading-relaxed text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:bg-[var(--surface-alt)] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#e05252]">
                        {formError}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[var(--subtle)]">
                      Abre direto no seu e-mail
                    </span>
                    <button
                      type="submit"
                      className="group relative inline-flex min-h-10 cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                    >
                      <span className="inline-flex items-center gap-2 transition-[translate] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-3">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-white/85 transition-opacity duration-200 ease-out group-hover:opacity-0"
                        />
                        <span>Continuar</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 inline-flex translate-x-2 items-center opacity-0 transition-[translate,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </span>
                    </button>
                  </div>
                </motion.form>
              )}

              {emailView === 'ready' && (
                <motion.div
                  key="email-ready"
                  initial={
                    prefersReducedMotion ? false : {opacity: 0, y: 10, scale: 0.985}
                  }
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : {opacity: 0, y: -8, scale: 0.985}
                  }
                  transition={cardTransition}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <CheckIcon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-[var(--fg)]">
                      Rascunho pronto
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                      Tentamos abrir seu e-mail automaticamente. Se preferir enviar
                      pelo navegador, escolha uma opção abaixo:
                    </p>

                    <div className="mt-4 rounded-xl bg-[var(--surface-alt)] px-3.5 py-2.5 text-xs">
                      <p className="truncate font-medium text-[var(--fg)]">
                        {resolvedSubject}
                      </p>
                      <p className="mt-0.5 truncate text-[var(--muted)]">
                        Para: {PROFILE.email}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                      >
                        <span>Abrir no Gmail</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>

                      <a
                        href={mailtoUrl}
                        className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
                      >
                        App padrão
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        aria-label="Copiar texto da mensagem"
                        title={copiedDraft ? 'Copiado!' : 'Copiar texto'}
                        className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
                      >
                        {copiedDraft ? (
                          <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                        ) : (
                          <CopyIcon className="h-4 w-4 text-[var(--muted)]" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
                    <button
                      type="button"
                      onClick={() => setEmailView('compose')}
                      className="cursor-pointer whitespace-nowrap text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)]"
                    >
                      Editar mensagem
                    </button>
                    <span aria-hidden="true" className="text-[var(--subtle)]">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={handleResetEmailCard}
                      className="cursor-pointer whitespace-nowrap transition-colors duration-150 hover:text-[var(--fg)]"
                    >
                      Concluir
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SpotlightCard>

        <SpotlightCard
          theme={theme}
          restingBorder={false}
          intensity={0}
          borderGlow={theme === 'dark' ? 0.34 : 0.24}
          spotlightSize={250}
          proximity={80}
          smoothing={0.3}
          flare={false}
          grain={0}
          style={{'--spotlight-card-surface': 'var(--surface)'} as CSSProperties}
          className="h-full"
        >
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem]">
            <div>
            {/* Banner estilo perfil do Discord */}
            <div
              className={`relative h-[108px] w-full overflow-hidden ${
                !activeBannerSrc && !profileExtra.bannerColor
                  ? 'bg-gradient-to-br from-[#e2e6df] via-[#d7ddd3] to-[#cad2c5] dark:from-[#232328] dark:via-[#1b1b1f] dark:to-[#141416]'
                  : ''
              }`}
              style={
                !activeBannerSrc && profileExtra.bannerColor
                  ? {backgroundColor: profileExtra.bannerColor}
                  : undefined
              }
            >
              {activeBannerSrc && (
                <img
                  src={activeBannerSrc}
                  alt={`Banner de ${discordDisplayName} no Discord`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={handleBannerError}
                  className="h-full w-full object-cover"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/25 to-transparent"
              />
            </div>

            {/* Avatar sobreposto + balão de status personalizado */}
            <div className="relative -mt-10 flex items-end gap-3 px-6">
              <div className="relative h-[82px] w-[82px] shrink-0">
                <img
                  src={discordAvatar}
                  alt={`Avatar de @${discordUsername} no Discord`}
                  width={82}
                  height={82}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-[82px] w-[82px] rounded-full bg-[var(--surface)] object-cover object-top ring-[6px] ring-[var(--surface)]"
                />

                {profileExtra.avatarDecorationUrl && !decorationFailed && (
                  <img
                    src={profileExtra.avatarDecorationUrl}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setDecorationFailed(true)}
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.18] object-contain"
                  />
                )}

                {presence && <DiscordStatusBadge status={presence.status} />}
              </div>

              {presence?.customStatus && (
                <div className="relative mb-2 min-w-0 max-w-[calc(100%-96px)]">
                  <span
                    aria-hidden="true"
                    className="absolute -left-2 bottom-2.5 h-2 w-2 rounded-full border border-[var(--border)] bg-[var(--surface-alt)]"
                  />
                  <p className="truncate rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs text-[var(--fg)] shadow-sm">
                    {presence.customStatus}
                  </p>
                </div>
              )}
            </div>

            {/* Nome, @usuário, status e atividade */}
            <div className="px-6 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display truncate text-xl font-bold tracking-tight text-[var(--fg)]">
                  {discordDisplayName}
                </h3>
                {guildTag && (
                  <span className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--fg)]">
                    {guildTag}
                  </span>
                )}
              </div>

              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[var(--muted)]">
                <span>@{discordUsername}</span>
                {statusInfo && (
                  <>
                    <span aria-hidden="true" className="text-[var(--subtle)]">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`}
                      />
                      <span>{statusInfo.label}</span>
                    </span>
                  </>
                )}
              </p>

              {presence && presence.activities.length > 0 ? (
                <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3.5">
                  {presence.activities.map((item) => (
                    <ActivityRow key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 border-t border-[var(--border)] pt-3.5 text-sm leading-relaxed text-[var(--muted)]">
                  Disponível para conversar sobre ideias de novos projetos e oportunidades.
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2.5 px-6 pb-6">
            <a
              href={`https://discord.com/users/${PROFILE.discord.userId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full bg-[var(--fg)]/[0.08] px-5 py-2 text-sm font-semibold text-[var(--fg)] transition-colors duration-150 hover:bg-[#5865F2] hover:text-white"
            >
              Chamar no Discord
            </a>

            <button
              type="button"
              onClick={handleCopyDiscord}
              aria-label={
                copiedDiscord
                  ? 'Usuário do Discord copiado'
                  : `Copiar @${discordUsername}`
              }
              title={
                copiedDiscord ? 'Copiado!' : `Copiar @${discordUsername}`
              }
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--fg)]/[0.08] text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--fg)]/[0.14]"
            >
              {copiedDiscord ? (
                <CheckIcon className="h-[17px] w-[17px] text-[var(--accent)]" />
              ) : (
                <CopyIcon className="h-[17px] w-[17px]" />
              )}
            </button>
          </div>
        </article>
        </SpotlightCard>
      </AnimatedContent>
    </section>
  );
}
