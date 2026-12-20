import { create } from 'zustand';
import { db } from '../database/db';
import { generateUuid } from '../security/crypto';
import type { Language, ThemeMode, UserProfile } from '../types/domain';

export interface AppSettingsState {
  language: Language;
  theme: ThemeMode;
  questionFontSize: 'sm' | 'md' | 'lg';
  reduceMotion: boolean;
}

interface AppState {
  initialized: boolean;
  isOnline: boolean;
  profile: UserProfile | null;
  settings: AppSettingsState;
  commandPaletteOpen: boolean;
  crossTabWarning: boolean;
  installedPackIds: string[];

  bootstrap: () => Promise<void>;
  setLanguage: (lang: Language) => Promise<void>;
  setTheme: (theme: ThemeMode) => Promise<void>;
  setQuestionFontSize: (size: 'sm' | 'md' | 'lg') => Promise<void>;
  setReduceMotion: (val: boolean) => Promise<void>;
  saveProfile: (input: {
    displayName: string;
    currentRole?: string;
    targetRole?: string;
    preferredLanguage?: Language;
    learningInterests?: string[];
  }) => Promise<UserProfile>;
  clearLocalData: () => Promise<void>;
  refreshInstalledPackages: () => Promise<void>;
  setCommandPaletteOpen: (open: boolean) => void;
  setOnline: (online: boolean) => void;
  setCrossTabWarning: (warn: boolean) => void;
}

function applyThemeToDocument(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  try {
    localStorage.setItem('cd_theme', theme);
  } catch {
    // Ignore storage restriction
  }
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const dark = theme === 'dark' || (theme === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', dark);
}

export const useAppStore = create<AppState>((set, get) => ({
  initialized: false,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  profile: null,
  settings: {
    language: 'en',
    theme: 'system',
    questionFontSize: 'md',
    reduceMotion: false,
  },
  commandPaletteOpen: false,
  crossTabWarning: false,
  installedPackIds: [],

  bootstrap: async () => {
    try {
      const profiles = await db.userProfile.toArray();
      const profile = profiles[0] ?? null;

      const settingRows = await db.applicationSettings.toArray();
      const map = new Map(settingRows.map((r) => [r.key, r.value]));

      const language =
        (map.get('language') as Language | undefined) ??
        profile?.preferredLanguage ??
        'en';
      const theme = (map.get('theme') as ThemeMode | undefined) ?? 'system';
      const questionFontSize =
        (map.get('questionFontSize') as 'sm' | 'md' | 'lg' | undefined) ?? 'md';
      const reduceMotion = Boolean(map.get('reduceMotion') ?? false);

      applyThemeToDocument(theme);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = language;
      }

      const packs = await db.installedPackages
        .where('status')
        .equals('installed')
        .toArray();

      set({
        initialized: true,
        profile,
        settings: { language, theme, questionFontSize, reduceMotion },
        installedPackIds: packs.map((p) => p.trackId),
      });
    } catch {
      set({ initialized: true });
    }
  },

  setLanguage: async (language) => {
    const now = new Date().toISOString();
    await db.applicationSettings.put({ key: 'language', value: language, updatedAt: now });
    const prof = get().profile;
    if (prof) {
      const updated = { ...prof, preferredLanguage: language, updatedAt: now };
      await db.userProfile.put(updated);
      set({ profile: updated });
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
    set((s) => ({ settings: { ...s.settings, language } }));
  },

  setTheme: async (theme) => {
    await db.applicationSettings.put({
      key: 'theme',
      value: theme,
      updatedAt: new Date().toISOString(),
    });
    applyThemeToDocument(theme);
    set((s) => ({ settings: { ...s.settings, theme } }));
  },

  setQuestionFontSize: async (questionFontSize) => {
    await db.applicationSettings.put({
      key: 'questionFontSize',
      value: questionFontSize,
      updatedAt: new Date().toISOString(),
    });
    set((s) => ({ settings: { ...s.settings, questionFontSize } }));
  },

  setReduceMotion: async (reduceMotion) => {
    await db.applicationSettings.put({
      key: 'reduceMotion',
      value: reduceMotion,
      updatedAt: new Date().toISOString(),
    });
    set((s) => ({ settings: { ...s.settings, reduceMotion } }));
  },

  saveProfile: async (input) => {
    const trimmed = input.displayName.trim();
    if (trimmed.length < 2) {
      throw new Error('Display name must be at least 2 characters.');
    }
    const existing = get().profile;
    const now = new Date().toISOString();
    const next: UserProfile = existing
      ? {
          ...existing,
          displayName: trimmed,
          currentRole: input.currentRole ?? existing.currentRole,
          targetRole: input.targetRole ?? existing.targetRole,
          preferredLanguage: input.preferredLanguage ?? existing.preferredLanguage,
          learningInterests: input.learningInterests ?? existing.learningInterests,
          updatedAt: now,
        }
      : {
          profileId: generateUuid(),
          displayName: trimmed,
          currentRole: input.currentRole ?? '',
          targetRole: input.targetRole ?? '',
          preferredLanguage: input.preferredLanguage ?? get().settings.language,
          learningInterests: input.learningInterests ?? [],
          createdAt: now,
          updatedAt: now,
        };

    await db.transaction('rw', [db.userProfile, db.applicationSettings], async () => {
      await db.userProfile.clear();
      await db.userProfile.put(next);
      await db.applicationSettings.put({
        key: 'language',
        value: next.preferredLanguage,
        updatedAt: now,
      });
    });

    if (typeof document !== 'undefined') {
      document.documentElement.lang = next.preferredLanguage;
    }

    set((s) => ({
      profile: next,
      settings: { ...s.settings, language: next.preferredLanguage },
    }));
    return next;
  },

  clearLocalData: async () => {
    await db.delete();
    await db.open();
    set({
      profile: null,
      installedPackIds: [],
    });
  },

  refreshInstalledPackages: async () => {
    const packs = await db.installedPackages
      .where('status')
      .equals('installed')
      .toArray();
    set({ installedPackIds: packs.map((p) => p.trackId) });
  },

  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  setOnline: (isOnline) => set({ isOnline }),
  setCrossTabWarning: (crossTabWarning) => set({ crossTabWarning }),
}));
