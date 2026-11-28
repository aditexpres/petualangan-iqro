import type { IqroVolume } from '../data/types';

export const PROFILE_AVATARS = ['🧒', '👦', '👧', '🦁', '🐼', '🐰'] as const;

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  createdAt: string;
  stageStars: Record<string, number>;
  totalScore: number;
  streakDays: number;
  lastActiveDate: string | null;
  activeDates: string[];
  difficultQuestionIds: string[];
  writtenLetters: string[];
  bestSpeedScore: Record<string, number>;
}

export interface ProfilesStore {
  activeProfileId: string;
  profiles: ChildProfile[];
}

const LEGACY_STORAGE_KEY = 'petualangan_iqro_progress_v1';
const PROFILES_STORAGE_KEY = 'petualangan_iqro_profiles_v1';

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayDateString(todayStr: string): string {
  const [y, m, d] = todayStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateString(dt);
}

export function createDefaultProfile(name = 'Ananda', avatar = '🧒'): ChildProfile {
  return {
    id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || 'Ananda',
    avatar,
    createdAt: new Date().toISOString(),
    stageStars: {},
    totalScore: 0,
    streakDays: 0,
    lastActiveDate: null,
    activeDates: [],
    difficultQuestionIds: [],
    writtenLetters: [],
    bestSpeedScore: {},
  };
}

function sanitizeProfile(raw: Partial<ChildProfile>): ChildProfile {
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : `profile-${Date.now()}`,
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : 'Ananda',
    avatar: typeof raw.avatar === 'string' && raw.avatar ? raw.avatar : '🧒',
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    stageStars: raw.stageStars && typeof raw.stageStars === 'object' ? raw.stageStars : {},
    totalScore: typeof raw.totalScore === 'number' && Number.isFinite(raw.totalScore) ? raw.totalScore : 0,
    streakDays: typeof raw.streakDays === 'number' && Number.isFinite(raw.streakDays) ? raw.streakDays : 0,
    lastActiveDate: typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : null,
    activeDates: Array.isArray(raw.activeDates) ? raw.activeDates.filter((d): d is string => typeof d === 'string') : [],
    difficultQuestionIds: Array.isArray(raw.difficultQuestionIds)
      ? Array.from(new Set(raw.difficultQuestionIds.filter((id): id is string => typeof id === 'string')))
      : [],
    writtenLetters: Array.isArray(raw.writtenLetters)
      ? Array.from(new Set(raw.writtenLetters.filter((ch): ch is string => typeof ch === 'string')))
      : [],
    bestSpeedScore: raw.bestSpeedScore && typeof raw.bestSpeedScore === 'object' ? raw.bestSpeedScore : {},
  };
}

export function loadProfilesStore(): ProfilesStore {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProfilesStore>;
      if (Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        const profiles = parsed.profiles.map(sanitizeProfile);
        const hasActive = profiles.some((p) => p.id === parsed.activeProfileId);
        return {
          activeProfileId: hasActive && parsed.activeProfileId ? parsed.activeProfileId : profiles[0].id,
          profiles,
        };
      }
    }
  } catch {
    // fallback to migration / default
  }

  // Migrate legacy single-user progress if present
  const baseProfile = createDefaultProfile('Ananda', '🧒');
  baseProfile.id = 'default';
  try {
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as {
        stageStars?: Record<string, number>;
        totalScore?: number;
      };
      if (legacy.stageStars && typeof legacy.stageStars === 'object') {
        baseProfile.stageStars = legacy.stageStars;
      }
      if (typeof legacy.totalScore === 'number' && Number.isFinite(legacy.totalScore)) {
        baseProfile.totalScore = legacy.totalScore;
      }
    }
  } catch {
    // ignore invalid legacy JSON
  }

  const initialStore: ProfilesStore = {
    activeProfileId: baseProfile.id,
    profiles: [baseProfile],
  };
  saveProfilesStore(initialStore);
  return initialStore;
}

export function saveProfilesStore(store: ProfilesStore): void {
  try {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function getActiveProfile(store: ProfilesStore): ChildProfile {
  return store.profiles.find((p) => p.id === store.activeProfileId) || store.profiles[0];
}

export function getEffectiveStreak(profile: ChildProfile, todayStr: string = getLocalDateString()): number {
  if (!profile.lastActiveDate) return 0;
  const yesterdayStr = getYesterdayDateString(todayStr);
  if (profile.lastActiveDate === todayStr || profile.lastActiveDate === yesterdayStr) {
    return profile.streakDays;
  }
  return 0;
}

export function applyDailyStreak(profile: ChildProfile, todayStr: string = getLocalDateString()): ChildProfile {
  const activeDates = Array.from(new Set([...profile.activeDates, todayStr])).slice(-30);

  if (profile.lastActiveDate === todayStr) {
    return {
      ...profile,
      streakDays: Math.max(1, profile.streakDays),
      activeDates,
    };
  }

  const yesterdayStr = getYesterdayDateString(todayStr);
  const nextStreak = profile.lastActiveDate === yesterdayStr ? profile.streakDays + 1 : 1;

  return {
    ...profile,
    streakDays: nextStreak,
    lastActiveDate: todayStr,
    activeDates,
  };
}

export interface DayActivityDot {
  dateStr: string;
  label: string;
  isActive: boolean;
  isToday: boolean;
}

const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function getLast7DaysActivity(profile: ChildProfile): DayActivityDot[] {
  const today = new Date();
  const activeSet = new Set(profile.activeDates);
  const todayStr = getLocalDateString(today);
  const result: DayActivityDot[] = [];

  for (let offset = 6; offset >= 0; offset--) {
    const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const dateStr = getLocalDateString(dt);
    result.push({
      dateStr,
      label: DAY_LABELS[dt.getDay()],
      isActive: activeSet.has(dateStr),
      isToday: dateStr === todayStr,
    });
  }

  return result;
}

export function isVolumeCompleted(volume: IqroVolume, stageStars: Record<string, number>): boolean {
  return volume.stages.length > 0 && volume.stages.every((s) => (stageStars[s.id] || 0) > 0);
}

export function getVolumeStars(volume: IqroVolume, stageStars: Record<string, number>): { earned: number; max: number } {
  const max = volume.stages.length * 3;
  const earned = volume.stages.reduce((sum, stg) => sum + (stageStars[stg.id] || 0), 0);
  return { earned, max };
}

export function resetProfileProgress(profile: ChildProfile): ChildProfile {
  return {
    ...profile,
    stageStars: {},
    totalScore: 0,
    streakDays: 0,
    lastActiveDate: null,
    activeDates: [],
    difficultQuestionIds: [],
    writtenLetters: [],
    bestSpeedScore: {},
  };
}

export function exportProfilesBackupJson(store: ProfilesStore): string {
  return JSON.stringify(
    {
      app: 'Petualangan Iqro',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      activeProfileId: store.activeProfileId,
      profiles: store.profiles,
    },
    null,
    2
  );
}

export function parseProfilesBackupJson(jsonText: string): ProfilesStore | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<ProfilesStore>;
    if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      return null;
    }
    const profiles = parsed.profiles.map(sanitizeProfile);
    const hasActive = profiles.some((p) => p.id === parsed.activeProfileId);
    return {
      activeProfileId: hasActive && parsed.activeProfileId ? parsed.activeProfileId : profiles[0].id,
      profiles,
    };
  } catch {
    return null;
  }
}
