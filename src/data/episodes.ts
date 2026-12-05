// Phase 2 model only. No invented speakers, episodes, dates or YouTube links.
export interface Episode {
  title: string;
  description: string;
  abstract: string;
  speaker: { name: string; title: string; affiliation: string } | null;
  pillarTags: number[];
  level: 1 | 2 | 3 | 4 | 5;
  playlist: number;
  date: string | null;
  youtubeId: string | null;
  status: 'planned' | 'published';
}
export const episodes: Episode[] = [];
