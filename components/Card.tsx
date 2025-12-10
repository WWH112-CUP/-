import React from 'react';
import { GridItem } from '../types';
import { motion } from 'framer-motion';

interface CardProps {
  item: GridItem;
  onClick: (id: string) => void;
}

export const Card: React.FC<CardProps> = ({ item, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={
        item.isFound
          ? { scale: [1, 1.2, 0], opacity: 0 } // Poof away effect
          : item.isWrong
          ? { x: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } } // Shake effect
          : { scale: 1, opacity: 1 }
      }
      className={`
        relative flex items-center justify-center 
        aspect-square rounded-xl shadow-md border-b-4
        text-3xl md:text-4xl font-bold select-none
        transition-colors duration-200
        ${item.isFound 
          ? 'bg-green-400 border-green-600 text-white cursor-default pointer-events-none' 
          : item.isWrong
          ? 'bg-red-100 border-red-300 text-red-600'
          : 'bg-white border-blue-200 text-slate-700 hover:border-blue-400'
        }
      `}
      onClick={() => !item.isFound && onClick(item.id)}
      disabled={item.isFound}
    >
      {item.char}
    </motion.button>
  );
};
