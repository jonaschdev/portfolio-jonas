import {PROFILE} from '../data/portfolio';

export type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline';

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

export interface ActivityDisplay {
  id: string;
  label: string;
  detail: string | null;
  imageUrl: string | null;
  imageAlt: string;
  smallImageUrl: string | null;
  url: string | null;
}

export interface DiscordPresence {
  username: string;
  displayName: string;
  avatarUrl: string;
  status: DiscordStatus;
  activities: ActivityDisplay[];
  customStatus: string | null;
  guildTag: string | null;
}

export interface DiscordProfileExtra {
  bannerUrl: string | null;
  bannerColor: string | null;
  avatarDecorationUrl: string | null;
  guildTag: string | null;
}

export const STATUS_META: Record<
  DiscordStatus,
  {label: string; dotClass: string}
> = {
  online: {label: 'Online', dotClass: 'bg-[#23a55a]'},
  idle: {label: 'Ausente', dotClass: 'bg-[#f0b232]'},
  dnd: {label: 'Não perturbar', dotClass: 'bg-[#f23f43]'},
  offline: {label: 'Offline', dotClass: 'bg-[#80848e]'},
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

function intToHexColor(color: number | null | undefined): string | null {
  if (typeof color !== 'number' || !Number.isFinite(color)) return null;
  return `#${Math.max(0, Math.min(0xffffff, Math.round(color)))
    .toString(16)
    .padStart(6, '0')}`;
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
      act.type === 1
        ? 'Transmitindo'
        : act.type === 3
          ? 'Assistindo'
          : 'Jogando';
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
      detail: spotify.artist
        ? `Spotify · ${spotify.artist}`
        : 'Ouvindo no Spotify',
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

export async function fetchDiscordPresence(
  userId: string,
): Promise<DiscordPresence | null> {
  try {
    const response = await fetch(
      `https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`,
    );
    if (!response.ok) return null;
    const payload = await response.json();
    const data = payload?.data;
    if (!data) return null;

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

    const guildTag = user?.primary_guild?.tag || user?.clan?.tag || null;

    return {
      username: user?.username || PROFILE.discord.username,
      displayName:
        user?.global_name || user?.username || PROFILE.discord.username,
      avatarUrl,
      status,
      activities,
      customStatus,
      guildTag: typeof guildTag === 'string' ? guildTag : null,
    };
  } catch {
    return null;
  }
}

export async function fetchDiscordProfileExtra(
  userId: string,
): Promise<DiscordProfileExtra | null> {
  try {
    const response = await fetch(
      `https://japi.rest/discord/v1/user/${encodeURIComponent(userId)}`,
    );
    if (!response.ok) return null;
    const payload = await response.json();
    const data = payload?.data;
    if (!data) return null;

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

    const guildTag = data.primary_guild?.tag || data.clan?.tag || null;

    return {
      bannerUrl,
      bannerColor,
      avatarDecorationUrl,
      guildTag: typeof guildTag === 'string' ? guildTag : null,
    };
  } catch {
    return null;
  }
}
