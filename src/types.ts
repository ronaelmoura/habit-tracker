export interface Habit {
  id: string;
  name: string;
  emoji: string;
  createdAt: string;
  completions: string[]; // ISO date strings (yyyy-mm-dd), one per completed day
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  check: (habits: Habit[], totalXp: number) => boolean;
}

export interface AppState {
  habits: Habit[];
  xp: number;
  unlockedAchievements: string[];
}
