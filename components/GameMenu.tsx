import React, { useState } from 'react';
import { Difficulty, LevelConfig } from '../types';
import { PRESET_LEVELS } from '../constants';
import { Sparkles, Brain, Grid2X2, Zap } from 'lucide-react';

interface GameMenuProps {
  onStartLevel: (config: LevelConfig) => void;
  onStartAI: (difficulty: Difficulty, customTarget?: string) => void;
  isLoading: boolean;
}

export const GameMenu: React.FC<GameMenuProps> = ({ onStartLevel, onStartAI, isLoading }) => {
  const [customInput, setCustomInput] = useState('');
  const [activeTab, setActiveTab] = useState<'preset' | 'ai'>('preset');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      onStartAI(Difficulty.HARD, customInput.trim()[0]); // Use first char only
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8">
      <div className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-cartoon text-blue-600 mb-4 drop-shadow-sm">
          火眼金睛
        </h1>
        <p className="text-xl text-slate-500">
          Visual Discrimination Training for Kids
        </p>
      </div>

      <div className="flex justify-center mb-8 gap-4">
         <button 
           onClick={() => setActiveTab('preset')}
           className={`px-6 py-3 rounded-full font-bold text-lg flex items-center gap-2 transition-all ${activeTab === 'preset' ? 'bg-blue-500 text-white shadow-lg scale-105' : 'bg-white text-slate-500 hover:bg-blue-50'}`}
         >
           <Grid2X2 size={24} /> 经典关卡
         </button>
         <button 
           onClick={() => setActiveTab('ai')}
           className={`px-6 py-3 rounded-full font-bold text-lg flex items-center gap-2 transition-all ${activeTab === 'ai' ? 'bg-purple-500 text-white shadow-lg scale-105' : 'bg-white text-slate-500 hover:bg-purple-50'}`}
         >
           <Sparkles size={24} /> AI 生成
         </button>
      </div>

      {activeTab === 'preset' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRESET_LEVELS.map((level, idx) => (
            <button
              key={idx}
              onClick={() => onStartLevel(level)}
              className="group bg-white p-6 rounded-2xl shadow-sm border-2 border-slate-100 hover:border-blue-400 hover:shadow-md transition-all text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-6xl font-bold">{level.target}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{level.themeName}</h3>
              <div className="flex gap-2 mb-4">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  level.difficulty === Difficulty.EASY ? 'bg-green-100 text-green-700' :
                  level.difficulty === Difficulty.MEDIUM ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {level.difficulty === Difficulty.EASY ? '简单' : level.difficulty === Difficulty.MEDIUM ? '中等' : '困难'}
                </span>
                <span className="px-2 py-1 rounded text-xs bg-slate-100 text-slate-600">
                  找 {level.targetCount} 个
                </span>
              </div>
              <div className="text-4xl text-blue-600 font-bold text-center py-4 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                 {level.target} <span className="text-slate-300 text-2xl mx-2">vs</span> <span className="text-slate-500 text-3xl">{level.distractors[0]}</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                <Brain className="text-purple-500" /> 智能出题
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Choose a difficulty and let the AI create a unique puzzle just for you! It can generate similar Chinese characters, letters, or symbols.
              </p>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => onStartAI(Difficulty.EASY)}
                  disabled={isLoading}
                  className="w-full bg-green-50 hover:bg-green-100 text-green-700 font-bold py-4 px-6 rounded-xl border border-green-200 flex justify-between items-center transition-all disabled:opacity-50"
                >
                  <span>简单模式 (Easy)</span>
                  <Zap size={20} className="fill-green-700" />
                </button>
                <button 
                  onClick={() => onStartAI(Difficulty.MEDIUM)}
                  disabled={isLoading}
                  className="w-full bg-yellow-50 hover:bg-yellow-100 text-yellow-700 font-bold py-4 px-6 rounded-xl border border-yellow-200 flex justify-between items-center transition-all disabled:opacity-50"
                >
                   <span>中等模式 (Medium)</span>
                   <div className="flex"><Zap size={20} className="fill-yellow-700" /><Zap size={20} className="fill-yellow-700" /></div>
                </button>
                <button 
                  onClick={() => onStartAI(Difficulty.HARD)}
                  disabled={isLoading}
                  className="w-full bg-red-50 hover:bg-red-100 text-red-700 font-bold py-4 px-6 rounded-xl border border-red-200 flex justify-between items-center transition-all disabled:opacity-50"
                >
                   <span>挑战模式 (Hard)</span>
                   <div className="flex"><Zap size={20} className="fill-red-700" /><Zap size={20} className="fill-red-700" /><Zap size={20} className="fill-red-700" /></div>
                </button>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl border border-purple-200">
              <h4 className="font-bold text-purple-900 mb-3">Custom Challenge</h4>
              <p className="text-sm text-purple-700 mb-4">Want to practice a specific character? Enter it here!</p>
              <form onSubmit={handleCustomSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  maxLength={1}
                  placeholder="e.g. 龙"
                  className="flex-1 p-4 rounded-xl border-2 border-purple-200 text-2xl text-center focus:border-purple-500 outline-none"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={!customInput || isLoading}
                  className="bg-purple-600 text-white font-bold rounded-xl px-6 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  GO
                </button>
              </form>
              {isLoading && (
                 <div className="mt-4 flex items-center justify-center gap-2 text-purple-600 font-medium animate-pulse">
                   <Sparkles className="animate-spin" /> 正在生成题目...
                 </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
