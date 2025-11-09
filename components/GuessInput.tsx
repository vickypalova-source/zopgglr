
import React from 'react';

interface GuessInputProps {
  userGuess: string;
  setUserGuess: (guess: string) => void;
  handleGuessSubmit: (e: React.FormEvent) => void;
  isVerifying: boolean;
  isRevealed: boolean;
}

const GuessInput: React.FC<GuessInputProps> = ({
  userGuess,
  setUserGuess,
  handleGuessSubmit,
  isVerifying,
  isRevealed,
}) => {
  const isDisabled = isVerifying || isRevealed;

  return (
    <form onSubmit={handleGuessSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={userGuess}
        onChange={(e) => setUserGuess(e.target.value)}
        placeholder="What's this animal?"
        disabled={isDisabled}
        className="flex-grow w-full text-lg px-5 py-3 bg-slate-800 border-2 border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={isDisabled}
        className="w-full sm:w-auto text-lg font-bold px-8 py-3 bg-emerald-500 text-white rounded-lg shadow-md hover:bg-emerald-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-700 flex items-center justify-center"
      >
        {isVerifying ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Verifying...
          </>
        ) : (
          'Guess'
        )}
      </button>
    </form>
  );
};

export default GuessInput;
