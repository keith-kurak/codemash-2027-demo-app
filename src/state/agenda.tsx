import { createContext, useContext, useState, type ReactNode } from 'react';

import type { Highlight } from '@/data/sessions';

export interface Feedback {
  rating: number;
  recommend: boolean;
  highlight: Highlight;
  comment: string;
  submitted: boolean;
}

export interface Settings {
  reminders: boolean;
  reminderMinutes: number;
  digestTime: Date;
  textSize: number;
  favoritesOnly: boolean;
  arrival: Date;
}

export const EMPTY_FEEDBACK: Feedback = {
  rating: 0,
  recommend: true,
  highlight: 'Content',
  comment: '',
  submitted: false,
};

export const TEXT_SIZE = { min: 14, max: 22, default: 17 };

const DEFAULT_SETTINGS: Settings = {
  reminders: true,
  reminderMinutes: 10,
  digestTime: new Date(2027, 0, 14, 8, 0),
  textSize: TEXT_SIZE.default,
  favoritesOnly: false,
  arrival: new Date(2027, 0, 13),
};

interface AgendaState {
  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
  feedback: Record<string, Feedback>;
  saveFeedback: (id: string, feedback: Feedback) => void;
  settings: Settings;
  updateSettings: (changes: Partial<Settings>) => void;
}

const AgendaContext = createContext<AgendaState | null>(null);

// Keeps app state in memory, so each launch starts fresh for the demo
export function AgendaProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(['s3', 's9']));
  const [feedback, setFeedback] = useState<Record<string, Feedback>>({});
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  const value: AgendaState = {
    favorites,
    toggleFavorite: (id) =>
      setFavorites((current) => {
        const next = new Set(current);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      }),
    feedback,
    saveFeedback: (id, next) => setFeedback((current) => ({ ...current, [id]: next })),
    settings,
    updateSettings: (changes) => setSettings((current) => ({ ...current, ...changes })),
  };

  return <AgendaContext.Provider value={value}>{children}</AgendaContext.Provider>;
}

export function useAgenda(): AgendaState {
  const state = useContext(AgendaContext);
  if (!state) {
    throw new Error('useAgenda must be used inside AgendaProvider');
  }
  return state;
}
