import React from 'react';

interface FeedbackDisplayProps {
  feedback: string;
  isCorrect: boolean | null;
  animalName: string;
  isRevealed: boolean;
}

const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback, isCorrect, animalName, isRevealed }) => {
  if (isCorrect === null) {
    return <div className="h-24"></div>; // Placeholder for layout consistency
  }

  return (
    <div className={`p-5 rounded-lg transition-all duration-500 transform ${isCorrect !== null ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
      {isRevealed && isCorrect ? (
        <div className="text-center bg-emerald-900/50 border border-emerald-700 p-5 rounded-lg">
          <h3 className="text-2xl font-bold text-emerald-300">Correct!</h3>
          <p className="mt-2 text-lg text-slate-200">{`It's a ${animalName}!`}</p>
          <p className="mt-4 text-slate-300 italic">"{feedback}"</p>
        </div>
      ) : (
         <div className="text-center bg-red-900/50 border border-red-700 p-5 rounded-lg">
          <h3 className="text-2xl font-bold text-red-300">Incorrect!</h3>
          <p className="mt-2 text-lg text-slate-200">{`The correct answer was a ${animalName}.`}</p>
          <p className="mt-4 text-slate-300 italic">Here's a fun fact anyway: "{feedback}"</p>
        </div>
      )}
    </div>
  );
};

export default FeedbackDisplay;