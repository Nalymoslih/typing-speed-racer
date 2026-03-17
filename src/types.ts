export type Difficulty = 'easy' | 'medium' | 'hard';
export type Duration = 30 | 60 | 120;
export type GameState = 'setup' | 'countdown' | 'racing' | 'finished';
export type Theme = 'dark' | 'light';

export interface RaceResult {
  id: string;
  date: string;
  wpm: number;
  accuracy: number;
  difficulty: Difficulty;
  duration: Duration;
  timeElapsed: number;
  totalChars: number;
  correctChars: number;
  errorChars: number;
  errorKeys: Record<string, number>;
}

export interface GameConfig {
  difficulty: Difficulty;
  duration: Duration;
}
