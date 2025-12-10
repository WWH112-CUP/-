import React, { useState, useEffect, useCallback } from 'react';
import { LevelConfig, GridItem } from '../types';
import { Card } from './Card';
import { ArrowLeft, Target, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GameProps {
  level: LevelConfig;
  onBack: () => void;
  onWin: () => void;
}

export const Game: React.FC<GameProps> = ({ level, onBack, onWin }) => {
  const [items, setItems] = useState<GridItem[]>([]);
  const [foundCount, setFoundCount] = useState(0);

  // Initialize Board
  useEffect(() => {
    const totalCells = level.gridSize;
    const targetCount = level.targetCount;
    const distractorCount = totalCells - targetCount;

    const newItems: GridItem[] = [];

    // Add targets
    for (let i = 0; i < targetCount; i++) {
      newItems.push({
        id: `target-${i}`,
        char: level.target,
        isTarget: true,
        isFound: false,
      });
    }

    // Add distractors
    for (let i = 0; i < distractorCount; i++) {
      const distChar = level.distractors[Math.floor(Math.random() * level.distractors.length)];
      newItems.push({
        id: `dist-${i}`,
        char: distChar,
        isTarget: false,
        isFound: false,
      });
    }

    // Shuffle
    for (let i = newItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newItems[i], newItems[j]] = [newItems[j], newItems[i]];
    }

    setItems(newItems);
    setFoundCount(0);
  }, [level]);

  const handleCardClick = useCallback((id: string) => {
    setItems(prevItems => {
      return prevItems.map(item => {
        if (item.id !== id) return item;

        if (item.isTarget) {
          // Correct click
          if (!item.isFound) {
            // Trigger confetti from the click position (approximate) if we wanted complex effects, 
            // but we'll do screen confetti on win.
            return { ...item, isFound: true };
          }
        } else {
          // Wrong click
          // We can reset isWrong after a delay using a separate effect if needed,
          // but here we just trigger it. Ideally we need a timeout to clear it.
          // For simplicity in this structure, we handle the animation reset via a key or timeout in parent?
          // Actually, let's use a timeout in the component via a side effect, 
          // but doing it purely in state:
          return { ...item, isWrong: true };
        }
        return item;
      });
    });
  }, []);

  // Effect to clear "isWrong" state after animation
  useEffect(() => {
    const wrongItems = items.filter(i => i.isWrong);
    if (wrongItems.length > 0) {
      const timer = setTimeout(() => {
        setItems(prev => prev.map(i => i.isWrong ? { ...i, isWrong: false } : i));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [items]);

  // Check Win Condition
  useEffect(() => {
    const found = items.filter(i => i.isFound).length;
    setFoundCount(found);

    if (found === level.targetCount && level.targetCount > 0) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#60A5FA', '#34D399', '#FBBF24', '#F87171']
      });
      setTimeout(onWin, 1000);
    }
  }, [items, level.targetCount, onWin]);

  // Determine grid columns based on level grid size
  const getGridCols = () => {
    // Mobile first, then desktop
    if (level.gridSize <= 16) return "grid-cols-4"; // 4x4
    if (level.gridSize <= 25) return "grid-cols-5"; // 5x5
    if (level.gridSize <= 36) return "grid-cols-4 sm:grid-cols-6"; // 6x6
    return "grid-cols-5 sm:grid-cols-6 md:grid-cols-7"; // larger
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col h-full min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
        >
          <ArrowLeft />
        </button>
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Target</span>
             <div className="flex items-center gap-2">
                <span className="text-4xl font-bold text-blue-600 leading-none">{level.target}</span>
             </div>
          </div>
          <div className="h-10 w-px bg-slate-200"></div>
          <div className="flex flex-col items-center">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Progress</span>
             <div className="flex items-center gap-1 text-slate-700">
                <span className="text-2xl font-bold text-green-500">{foundCount}</span>
                <span className="text-lg text-slate-300">/</span>
                <span className="text-lg font-bold">{level.targetCount}</span>
             </div>
          </div>
        </div>
        
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>

      {/* Instructions */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-cartoon text-slate-700">
          找出所有的 <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-lg mx-1 transform -rotate-2 border border-blue-200">{level.target}</span> !
        </h2>
      </div>

      {/* Grid */}
      <div className={`grid ${getGridCols()} gap-3 sm:gap-4 mx-auto w-full max-w-2xl`}>
        {items.map(item => (
          <Card key={item.id} item={item} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
};
