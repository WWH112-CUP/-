import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, LevelConfig } from '../types';
import { DIFFICULTY_CONFIG } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to get random integer between min and max
const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateLevelWithAI = async (difficulty: Difficulty, userTarget?: string): Promise<LevelConfig> => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const targetCount = getRandomInt(config.targetCountRange[0], config.targetCountRange[1]);
  
  // If user provides a target, we just find distractors.
  // If not, we ask AI to pick a confusing set suitable for kids.
  
  const prompt = userTarget 
    ? `Find ${config.distractorCount} characters that look very visually similar to the Chinese character or symbol '${userTarget}'. They should be commonly confused by children. Return JSON.`
    : `Generate a visual discrimination puzzle set for Chinese elementary students. Pick a Target character (can be a Chinese character like '人' or '入', or similar symbols). Then provide ${config.distractorCount} Distractor characters that look very similar. Difficulty: ${difficulty}. Return JSON.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            target: { type: Type.STRING, description: "The target character to find" },
            distractors: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Array of confusingly similar characters"
            },
            themeName: { type: Type.STRING, description: "A short, fun name for this challenge in Chinese" }
          },
          required: ["target", "distractors", "themeName"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    
    // Fallback if parsing fails or empty
    if (!data.target || !data.distractors || data.distractors.length === 0) {
      throw new Error("Invalid AI response");
    }

    return {
      target: data.target,
      distractors: data.distractors,
      gridSize: config.gridSize,
      targetCount: targetCount,
      difficulty: difficulty,
      themeName: data.themeName
    };

  } catch (error) {
    console.error("AI Generation failed, falling back to basic logic", error);
    // Fallback static level if AI fails
    return {
      target: 'O',
      distractors: ['0', 'Q', 'C', 'D'],
      gridSize: config.gridSize,
      targetCount: targetCount,
      difficulty: difficulty,
      themeName: 'AI 休息中 (离线模式)'
    };
  }
};
