import {type CSSProperties, useEffect, useState} from 'react';
import {PROFILE, SITE_CONTENT, type ThemeMode} from '../../data/portfolio';
import {
  type ActivityDisplay,
  type DiscordPresence,
  type DiscordProfileExtra,
  type DiscordStatus,
  fetchDiscordPresence,
  fetchDiscordProfileExtra,
  STATUS_META,
} from '../../services/discord';
import {copyText} from '../../utils/clipboard';
import {ArrowUpRightIcon, CheckIcon, CopyIcon} from '../Icons';
import {SpotlightCard} from '../SpotlightCard';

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
        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--subtle)] transition-colors duration-150 group-hover:text-[var(--accent)]" />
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

export function DiscordCard({theme}: {theme: ThemeMode}) {
  const copy = SITE_CONTENT.contact.discord;
  const [copiedDiscord, setCopiedDiscord] = useState(false);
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
      const next = await fetchDiscordPresence(userId);
      if (next && !cancelled) setPresence(next);
    };

    const loadMeta = async () => {
      const meta = await fetchDiscordProfileExtra(userId);
      if (meta && !cancelled) {
        setRemoteBannerFailed(false);
        setDecorationFailed(false);
        setProfileExtra(meta);
      }
    };

    void loadPresence();
    void loadMeta();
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

  const handleCopyDiscord = async () => {
    const ok = await copyText(discordUsername);
    if (ok) {
      setCopiedDiscord(true);
      window.setTimeout(() => setCopiedDiscord(false), 2000);
    }
  };

  return (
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
          <header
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
          </header>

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
                  <span aria-hidden="true" className="divider-dot">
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
                {copy.fallbackCopy}
              </p>
            )}
          </div>
        </div>

        <footer className="mt-5 flex items-center gap-2.5 px-6 pb-6">
          <a
            href={`https://discord.com/users/${PROFILE.discord.userId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full bg-[var(--fg)]/[0.08] px-5 py-2 text-sm font-semibold text-[var(--fg)] transition-colors duration-450 hover:bg-[#5865F2] hover:text-white"
          >
            {copy.cta}
          </a>

          <button
            type="button"
            onClick={handleCopyDiscord}
            aria-label={
              copiedDiscord ? copy.copiedAria : `Copiar @${discordUsername}`
            }
            title={
              copiedDiscord
                ? SITE_CONTENT.contact.email.copiedCta
                : `Copiar @${discordUsername}`
            }
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--fg)]/[0.08] text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--fg)]/[0.14]"
          >
            {copiedDiscord ? (
              <CheckIcon className="h-[17px] w-[17px] text-[var(--accent)]" />
            ) : (
              <CopyIcon className="h-[17px] w-[17px]" />
            )}
          </button>
        </footer>
      </article>
    </SpotlightCard>
  );
}
