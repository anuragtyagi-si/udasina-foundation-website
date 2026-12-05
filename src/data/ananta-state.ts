import type { Episode } from './episodes';

export interface AnantaConfig {
  anantaLive: boolean;
  channelUrl: string | null;
  featuredYoutubeId: string | null;
  notificationsEnabled: boolean;
  playlistUrls: Partial<Record<number, string>>;
  levelUrls: Partial<Record<1 | 2 | 3 | 4 | 5, string>>;
}

// Reject malformed/untrusted destinations at build time, not in a visitor's browser.
export function youtubeUrl(value: string): string {
  const u = new URL(value);
  if (u.protocol !== 'https:' || !['youtube.com', 'www.youtube.com'].includes(u.hostname) || u.username || u.password || u.port || u.pathname === '/') {
    throw new Error('ANANTA links must be confirmed HTTPS YouTube URLs.');
  }
  return u.href;
}

export function getAnantaState(config: AnantaConfig, episodes: Episode[]) {
  if (!config.anantaLive) return { live: false, featured: null, published: [] as Episode[] };
  if (!config.channelUrl) throw new Error('A verified ANANTA channel URL is required before launch.');
  youtubeUrl(config.channelUrl);
  for (const value of [...Object.values(config.playlistUrls), ...Object.values(config.levelUrls)]) if (value) youtubeUrl(value);
  const published = episodes.filter(e => e.status === 'published');
  for (const e of published) {
    if (!e.youtubeId || !/^[\w-]{11}$/.test(e.youtubeId) || !e.poster || !e.date) {
      throw new Error('Published ANANTA episodes require a valid video ID, confirmed date and local poster.');
    }
  }
  const featured = published.find(e => e.youtubeId === config.featuredYoutubeId) ?? null;
  if (!featured) throw new Error('Select a confirmed published episode for the live ANANTA broadcast.');
  return { live: true, featured, published };
}
