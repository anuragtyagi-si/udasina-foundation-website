import { episodes } from './episodes';
import { getAnantaState, type AnantaConfig } from './ananta-state';

// Launch with DATA ONLY: add confirmed episode records/local posters to episodes.ts,
// fill verified channel/playlist/level URLs, then set anantaLive to true.
// No invented channel, video, speaker, thumbnail, episode count or publication date.
export const ananta: AnantaConfig = {
  anantaLive: false,
  channelUrl: null,
  featuredYoutubeId: null,
  notificationsEnabled: false,
  playlistUrls: {},
  levelUrls: {},
};
export const anantaState = getAnantaState(ananta, episodes);
export const anantaLive = anantaState.live;
// Proposed learning labels, not claims of an approved or produced syllabus.
export const learningLevels = [
  { number: 1, name: 'Foundations', description: 'An introduction to the questions and vocabulary of interdisciplinary inquiry.' },
  { number: 2, name: 'Concepts & Methods', description: 'Explore concepts, relationships and the methods used to investigate them.' },
  { number: 3, name: 'Evidence & Case Studies', description: 'Consider how evidence is evaluated and applied to specific questions.' },
  { number: 4, name: 'Advanced Inquiry', description: 'Examine research methodologies, emerging questions and the limits of current knowledge.' },
  { number: 5, name: 'Expert Dialogues & Frontiers', description: 'Learn through proposed interdisciplinary conversations and critical discussion.' },
] as const;
