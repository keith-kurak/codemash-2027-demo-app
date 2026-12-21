import type { Track } from './sessions';

// SF Symbol names for each track, used by the iOS screens
export const TRACK_SYMBOLS = {
  Mobile: 'iphone',
  Web: 'globe',
  AI: 'sparkles',
  Cloud: 'cloud.fill',
} as const satisfies Record<Track, string>;
