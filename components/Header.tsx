
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface HeaderProps {
  score: number;
}

const Header: React.FC<HeaderProps> = ({ score }) => {
  return (
    <header className="flex justify-between items-center pb-4 border-b-2 border-slate-700">
      <div className="flex items-center space-x-3">
        <SparklesIcon className="w-8 h-8 text-emerald-400" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-500">
          Zoogle
        </h1>
      </div>
      <div className="text-right">
        <span className="text-sm font-medium text-slate-400">SCORE</span>
        <p className="text-3xl font-bold text-white">{score}</p>
      </div>
    </header>
  );
};

export default Header;
