import React, { useState } from 'react';
import { GameState, Difficulty, LevelConfig } from './types';
import { GameMenu } from './components/GameMenu';
import { Game } from './components/Game';
import { VictoryModal } from './components/VictoryModal';
import { generateLevelWithAI } from './services/geminiService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [currentLevel, setCurrentLevel] = useState<LevelConfig | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleStartLevel = (config: LevelConfig) => {
    setCurrentLevel(config);
    setGameState(GameState.PLAYING);
  };

  const handleStartAI = async (difficulty: Difficulty, customTarget?: string) => {
    setIsLoading(true);
    try {
      const config = await generateLevelWithAI(difficulty, customTarget);
      handleStartLevel(config);
    } catch (e) {
      console.error(e);
      alert("Oops! Could not generate a level. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleWin = () => {
    setGameState(GameState.VICTORY);
  };

  const handleRestart = () => {
    // If it was an AI level, we might want to regenerate? 
    // For simplicity, let's just replay the same config to beat the time/score, 
    // or maybe re-shuffle in the Game component.
    // Ideally, "Restart" just remounts the game component.
    setGameState(GameState.PLAYING);
    // Force a re-render of Game component by temporarily setting null or using a key
    // A simple way is to re-set the state object copy to trigger useEffect in Game
    if (currentLevel) {
        setCurrentLevel({ ...currentLevel });
    }
  };

  const handleBackToMenu = () => {
    setGameState(GameState.MENU);
    setCurrentLevel(null);
  };

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 font-sans">
      {gameState === GameState.MENU && (
        <GameMenu 
          onStartLevel={handleStartLevel} 
          onStartAI={handleStartAI}
          isLoading={isLoading}
        />
      )}

      {gameState === GameState.PLAYING && currentLevel && (
        <Game 
          level={currentLevel} 
          onBack={handleBackToMenu}
          onWin={handleWin}
        />
      )}

      {gameState === GameState.VICTORY && currentLevel && (
        <>
          <Game 
             level={currentLevel} 
             onBack={handleBackToMenu} 
             onWin={() => {}} // No-op, already won
          />
          <VictoryModal 
            target={currentLevel.target}
            onRestart={handleRestart} 
            onHome={handleBackToMenu} 
          />
        </>
      )}
    </div>
  );
};

export default App;
