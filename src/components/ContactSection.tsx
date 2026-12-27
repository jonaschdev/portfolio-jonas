import {useEffect, useState} from 'react';
import {PROFILE} from '../data/portfolio';
import {AnimatedContent} from './AnimatedContent';
import {ArrowUpRightIcon, CheckIcon, CopyIcon, DownloadIcon} from './Icons';

type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline';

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
}

const STATUS_META: Record<DiscordStatus, {label: string; dotClass: string}> = {
  online: {label: 'Online', dotClass: 'bg-emerald-500'},
  idle: {label: 'Ausente', dotClass: 'bg-amber-400'},
  dnd: {label: 'Não perturbar', dotClass: 'bg-rose-500'},
  offline: {label: 'Offline', dotClass: 'bg-zinc-500'},
};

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

  // Apps, editors (ex: VS Code) and games (type 0), streaming (type 1), watching (type 3)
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

  // Spotify listening activity with album cover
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
        <div className="relative h-12 w-12 shrink-0">
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-12 w-12 rounded-lg border border-[var(--border)] object-cover"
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
        <p className="truncate text-sm font-medium text-[var(--fg)]">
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
        className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2.5 transition-colors duration-150 hover:border-[var(--accent)]"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2.5">
      {content}
    </div>
  );
}

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [presence, setPresence] = useState<DiscordPresence | null>(null);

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
            }?size=128`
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

        setPresence({
          username: user?.username || PROFILE.discord.username,
          displayName:
            user?.global_name || user?.username || PROFILE.discord.username,
          avatarUrl,
          status,
          activities,
          customStatus,
        });
      } catch {
        // fallback stays clean without throwing
      }
    };

    void loadPresence();
    const interval = window.setInterval(loadPresence, 60_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  const discordUsername = presence?.username || PROFILE.discord.username;
  const discordAvatar = presence?.avatarUrl || PROFILE.avatarUrl;
  const statusInfo = presence ? STATUS_META[presence.status] : null;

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
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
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
              <a
                href={`mailto:${PROFILE.email}`}
                className="group relative inline-flex min-h-10 items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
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
              </a>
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
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[var(--subtle)] uppercase">
              Discord
            </p>

            <div className="mt-4 flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0">
                <img
                  src={discordAvatar}
                  alt={`Avatar de @${discordUsername} no Discord`}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full border-2 border-[var(--accent-ring)] object-cover object-top"
                />
                {statusInfo && (
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-[var(--surface)] ${statusInfo.dotClass}`}
                  />
                )}
              </div>

              <div className="min-w-0">
                <p className="font-display truncate text-lg font-bold tracking-tight text-[var(--fg)]">
                  @{discordUsername}
                </p>
                {statusInfo ? (
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-2 w-2 rounded-full ${statusInfo.dotClass}`}
                    />
                    <span>{statusInfo.label}</span>
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Perfil no Discord
                  </p>
                )}
              </div>
            </div>

            {presence && presence.activities.length > 0 ? (
              <div className="mt-4 space-y-2">
                {presence.activities.map((item) => (
                  <ActivityRow key={item.id} item={item} />
                ))}
              </div>
            ) : presence?.customStatus ? (
              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2.5">
                <p className="truncate text-sm text-[var(--fg)]">
                  {presence.customStatus}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                Se quiser falar comigo e trocar uma ideia sobre algum projeto ou
                oportunidade, é só copiar meu usuário e mandar mensagem.
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyDiscord}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface-alt)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
            >
              {copiedDiscord ? (
                <>
                  <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                  <span>Discord copiado!</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4 text-[var(--muted)]" />
                  <span>Copiar Discord</span>
                </>
              )}
            </button>
            <a
              href={`https://discord.com/users/${PROFILE.discord.userId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-[var(--muted)] transition-colors duration-150 hover:text-[var(--fg)]"
            >
              <span>Abrir perfil</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
