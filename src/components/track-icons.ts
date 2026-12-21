import LanguageIcon from '@expo/material-symbols/language.xml';
import CloudIcon from '@expo/material-symbols/cloud.xml';
import MobileIcon from '@expo/material-symbols/mobile.xml';
import NeurologyIcon from '@expo/material-symbols/neurology.xml';

import type { Track } from '@/data/sessions';

// Material Symbols for each track, used by the Android screens
export const TRACK_ICONS: Record<Track, number> = {
  Mobile: MobileIcon,
  Web: LanguageIcon,
  AI: NeurologyIcon,
  Cloud: CloudIcon,
};
