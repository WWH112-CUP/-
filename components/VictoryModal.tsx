import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Home, Trophy } from 'lucide-react';

interface VictoryModalProps {
  onRestart: () => void;
  onHome: () => void;
  target: string;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({ onRestart, onHome, target }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center border-4 border-yellow-300 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400"></div>
        
        <div className="mb-6 flex justify-center">
            <div className="relative">
                <Trophy size={80} className="text-yellow-400 fill-yellow-100" />
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-4 -right-4 text-4xl"
                >
                    ✨
                </motion.div>
            </div>
        </div>

        <h2 className="text-4xl font-cartoon text-slate-800 mb-2">太棒了!</h2>
        <p className="text-slate-500 mb-8">你找到了所有的 <span className="font-bold text-2xl text-blue-600 mx-1">{target}</span> !</p>

        <div className="flex gap-4 justify-center">
          <button 
            onClick={onHome}
            className="flex-1 flex flex-col items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-4 rounded-2xl font-bold transition-colors"
          >
            <Home size={24} />
            主菜单
          </button>
          <button 
            onClick={onRestart}
            className="flex-1 flex flex-col items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-2xl font-bold transition-colors shadow-lg shadow-blue-200"
          >
            <RefreshCw size={24} />
            再玩一次
          </button>
        </div>
      </motion.div>
    </div>
  );
};
