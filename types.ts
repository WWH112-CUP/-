export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD',
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  VICTORY = 'VICTORY',
}

export interface GridItem {
  id: string;
  char: string;
  isTarget: boolean;
  isFound: boolean;
  isWrong?: boolean; // For temporary shake animation
}

export interface LevelConfig {
  target: string;
  distractors: string[];
  gridSize: number; // e.g., 20 items total
  targetCount: number; // How many correct items to place
  difficulty: Difficulty;
  themeName?: string;
}

export interface GenerateParams {
  target?: string; // Optional user override
  difficulty: Difficulty;
}
