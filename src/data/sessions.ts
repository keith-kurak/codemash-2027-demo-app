// Fictional sessions for the demo. Any likeness to real talks is a coincidence.

export type Day = 'thu' | 'fri';
export type Track = 'Mobile' | 'Web' | 'AI' | 'Cloud';
export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Session {
  id: string;
  day: Day;
  // 24-hour start time, such as "09:00"
  start: string;
  minutes: number;
  title: string;
  speaker: string;
  room: string;
  track: Track;
  level: Level;
  abstract: string;
}

export const DAYS: { key: Day; label: string }[] = [
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
];

export const TRACKS: Track[] = ['Mobile', 'Web', 'AI', 'Cloud'];

export const TRACK_COLORS: Record<Track, string> = {
  Mobile: '#0A84FF',
  Web: '#FF9F0A',
  AI: '#BF5AF2',
  Cloud: '#30B158',
};

export const SESSIONS: Session[] = [
  {
    id: 's1',
    day: 'thu',
    start: '09:00',
    minutes: 60,
    title: 'Native UI Without the Native Code',
    speaker: 'Riley Chen',
    room: 'Cypress',
    track: 'Mobile',
    level: 'Beginner',
    abstract:
      'Your users can tell when an app feels off. Learn which details make an app feel at home on iOS and Android, and how to get them for free.',
  },
  {
    id: 's2',
    day: 'thu',
    start: '09:00',
    minutes: 60,
    title: 'CSS Is Awesome (Really)',
    speaker: 'Jordan Patel',
    room: 'Maple',
    track: 'Web',
    level: 'Intermediate',
    abstract:
      'Container queries, nesting, and :has() changed the game. A tour of modern CSS features you can ship today.',
  },
  {
    id: 's3',
    day: 'thu',
    start: '10:30',
    minutes: 60,
    title: 'Agents That Test Your App',
    speaker: 'Sam Okafor',
    room: 'Cypress',
    track: 'AI',
    level: 'Intermediate',
    abstract:
      'Coding agents can now drive simulators, tap through flows, and report what broke. See a full loop from prompt to verified pull request.',
  },
  {
    id: 's4',
    day: 'thu',
    start: '10:30',
    minutes: 60,
    title: 'Serverless at the Edge',
    speaker: 'Morgan Diaz',
    room: 'Birch',
    track: 'Cloud',
    level: 'Advanced',
    abstract:
      'Move your API next to your users. Trade-offs, cold starts, and data locality when you run code in hundreds of regions.',
  },
  {
    id: 's5',
    day: 'thu',
    start: '13:00',
    minutes: 60,
    title: 'From Prototype to App Store in a Day',
    speaker: 'Avery Kim',
    room: 'Cypress',
    track: 'Mobile',
    level: 'Beginner',
    abstract:
      'Build, sign, and submit a mobile app in one sitting. We start with an empty folder and end with a TestFlight link.',
  },
  {
    id: 's6',
    day: 'thu',
    start: '13:00',
    minutes: 60,
    title: 'Prompting Is a Design Skill',
    speaker: 'Casey Nguyen',
    room: 'Maple',
    track: 'AI',
    level: 'Beginner',
    abstract:
      'Good prompts look a lot like good specs. Practical patterns for getting reliable results from models in your product.',
  },
  {
    id: 's7',
    day: 'thu',
    start: '14:30',
    minutes: 60,
    title: 'Server Components in Practice',
    speaker: 'Drew Lopez',
    room: 'Maple',
    track: 'Web',
    level: 'Advanced',
    abstract:
      'Lessons from a year of shipping server components to production, including the parts nobody warned us about.',
  },
  {
    id: 's8',
    day: 'thu',
    start: '14:30',
    minutes: 60,
    title: 'Kubernetes for the Rest of Us',
    speaker: 'Taylor Brooks',
    room: 'Birch',
    track: 'Cloud',
    level: 'Beginner',
    abstract:
      'Pods, services, and deployments without the jargon. Just enough Kubernetes to deploy your app with confidence.',
  },
  {
    id: 's9',
    day: 'fri',
    start: '09:00',
    minutes: 60,
    title: 'Animations That Feel Right',
    speaker: 'Jamie Rivera',
    room: 'Cypress',
    track: 'Mobile',
    level: 'Intermediate',
    abstract:
      'Springs, gestures, and interruptible motion. Make interactions feel physical instead of scripted.',
  },
  {
    id: 's10',
    day: 'fri',
    start: '09:00',
    minutes: 60,
    title: 'Evaluating LLM Features',
    speaker: 'Quinn Foster',
    room: 'Maple',
    track: 'AI',
    level: 'Advanced',
    abstract:
      'You cannot improve what you cannot measure. Build an evaluation set and catch regressions before your users do.',
  },
  {
    id: 's11',
    day: 'fri',
    start: '10:30',
    minutes: 60,
    title: 'Accessibility Is a Feature',
    speaker: 'Parker Hughes',
    room: 'Cypress',
    track: 'Mobile',
    level: 'Beginner',
    abstract:
      'Screen readers, dynamic type, and reduced motion. Simple changes that make your app work for everyone.',
  },
  {
    id: 's12',
    day: 'fri',
    start: '10:30',
    minutes: 60,
    title: 'Observability on a Budget',
    speaker: 'Reese Morgan',
    room: 'Birch',
    track: 'Cloud',
    level: 'Intermediate',
    abstract:
      'Logs, metrics, and traces for small teams. Find the signal without paying for the noise.',
  },
  {
    id: 's13',
    day: 'fri',
    start: '13:00',
    minutes: 60,
    title: 'The Offline-First Web',
    speaker: 'Skyler Ward',
    room: 'Maple',
    track: 'Web',
    level: 'Intermediate',
    abstract:
      'Sync engines and local-first data make web apps fast and resilient. Patterns and pitfalls from real projects.',
  },
  {
    id: 's14',
    day: 'fri',
    start: '13:00',
    minutes: 60,
    title: 'One Codebase, Every Screen',
    speaker: 'Rowan Price',
    room: 'Cypress',
    track: 'Mobile',
    level: 'Advanced',
    abstract:
      'Phones, tablets, foldables, and the web. Structure a universal app so each platform still feels native.',
  },
  {
    id: 's15',
    day: 'fri',
    start: '14:30',
    minutes: 45,
    title: 'Closing Keynote: Ship Something Small',
    speaker: 'Emerson Gray',
    room: 'Main Hall',
    track: 'AI',
    level: 'Beginner',
    abstract:
      'The best way to learn a new tool is to ship something small with it. Stories and a challenge for the weekend.',
  },
];

export const HIGHLIGHTS = ['Content', 'Speaker', 'Demos', 'Slides'] as const;
export type Highlight = (typeof HIGHLIGHTS)[number];

export const REMINDER_MINUTES = [5, 10, 15, 30];

export function getSession(id: string): Session | undefined {
  return SESSIONS.find((session) => session.id === id);
}

export function dayLabel(day: Day): string {
  return DAYS.find((d) => d.key === day)?.label ?? day;
}

// "13:00" -> "1:00 PM"
export function formatTime(start: string): string {
  const [hours, minutes] = start.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

// Groups sessions by start time, in time order
export function groupByStart(sessions: Session[]): { start: string; data: Session[] }[] {
  const groups = new Map<string, Session[]>();
  for (const session of sessions) {
    groups.set(session.start, [...(groups.get(session.start) ?? []), session]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([start, data]) => ({ start, data }));
}
