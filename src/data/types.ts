export interface Question {
  id: string;
  arabic: string;
  correctAnswer: string;
  options: string[];
  explanation?: string;
  phoneticAudioCue?: string;
  baseAudioId?: string;
}

export interface Stage {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  questions: Question[];
}

export interface IqroVolume {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  badgeColor: string;
  icon: string;
  description: string;
  stages: Stage[];
}
