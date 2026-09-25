import type { IqroVolume } from './types';
import { generateFullIqroData } from './questionBankGenerator';

export * from './types';

// Full Master Question Bank: 150 questions per stage (20 stages x 150 = 3,000 questions)
export const IQRO_DATA: IqroVolume[] = generateFullIqroData();

export interface UserProgress {
  unlockedVolumeId: number; // Highest volume unlocked
  unlockedStageId: string; // Highest stage unlocked
  stageStars: Record<string, number>; // stageId -> 1..3 stars
  totalScore: number;
}

const STORAGE_KEY = 'petualangan_iqro_progress_v1';

export function loadProgress(): UserProgress {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch {
    // fallback
  }

  // Default initial progress
  return {
    unlockedVolumeId: 1,
    unlockedStageId: 'iqro1-s1',
    stageStars: {},
    totalScore: 0
  };
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // fallback
  }
}
