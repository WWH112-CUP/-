import { Difficulty, LevelConfig } from './types';

export const PRESET_LEVELS: LevelConfig[] = [
  {
    target: 'b',
    distractors: ['d', 'p', 'q'],
    gridSize: 16,
    targetCount: 5,
    difficulty: Difficulty.EASY,
    themeName: 'b / d / p / q 基础'
  },
  {
    target: '6',
    distractors: ['9', '8', '0'],
    gridSize: 20,
    targetCount: 6,
    difficulty: Difficulty.EASY,
    themeName: '数字大乱斗'
  },
  {
    target: 'm',
    distractors: ['n', 'w', 'u'],
    gridSize: 25,
    targetCount: 8,
    difficulty: Difficulty.MEDIUM,
    themeName: 'm / n / w'
  },
  {
    target: '士',
    distractors: ['土', '工', '干'],
    gridSize: 30,
    targetCount: 8,
    difficulty: Difficulty.HARD,
    themeName: '汉字：士 vs 土'
  },
  {
    target: '末',
    distractors: ['未', '木', '禾'],
    gridSize: 36,
    targetCount: 10,
    difficulty: Difficulty.HARD,
    themeName: '汉字：末 vs 未'
  },
];

export const DIFFICULTY_CONFIG = {
  [Difficulty.EASY]: {
    gridSize: 16, // 4x4
    targetCountRange: [3, 5],
    distractorCount: 2, // number of types of distractors
    timeBonus: 60,
  },
  [Difficulty.MEDIUM]: {
    gridSize: 25, // 5x5
    targetCountRange: [5, 8],
    distractorCount: 4,
    timeBonus: 45,
  },
  [Difficulty.HARD]: {
    gridSize: 42, // 6x7
    targetCountRange: [8, 12],
    distractorCount: 6,
    timeBonus: 30,
  },
};
