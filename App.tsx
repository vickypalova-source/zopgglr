import React, { useState, useEffect, useCallback } from 'react';
import { GameState, GuessResult } from './types';
import { generateAnimal, verifyGuessAndGetFact } from './services/geminiService';
import Header from './components/Header';
import ImageDisplay from './components/ImageDisplay';
import GuessInput from './components/GuessInput';
import FeedbackDisplay from './components/FeedbackDisplay';
import { ArrowPathIcon } from './components/icons/ArrowPathIcon';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.LOADING);
  const [currentAnimal, setCurrentAnimal] = useState<string>('');
  const [imageBase64, setImageBase64] = useState<string>('');
  const [userGuess, setUserGuess] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);

  const fetchNewAnimal = useCallback(async () => {
    setGameState(GameState.LOADING);
    setIsCorrect(null);
    setUserGuess('');
    setFeedback('');
    setError(null);
    try {
      const { animalName, imageBase64 } = await generateAnimal();
      setCurrentAnimal(animalName);
      setImageBase64(imageBase64);
      setGameState(GameState.GUESSING);
    } catch (err) {
      console.error('Error fetching new animal:', err);
      setError('Failed to generate a new animal. Please check your connection or API key and try again.');
      setGameState(GameState.ERROR);
    }
  }, []);

  useEffect(() => {
    fetchNewAnimal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGuessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userGuess.trim() || gameState !== GameState.GUESSING) return;
    
    setIsVerifying(true);
    setError(null);

    try {
      const result: GuessResult = await verifyGuessAndGetFact(userGuess, currentAnimal);
      setFeedback(result.fact);
      if (result.isCorrect) {
        setIsCorrect(true);
        setScore(prev => prev + 1);
        setGameState(GameState.REVEALED);
      } else {
        setIsCorrect(false);
        setGameState(GameState.REVEALED); // End the round even if incorrect
      }
    } catch (err) {
      console.error('Error verifying guess:', err);
      setError('Could not verify your guess. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.LOADING:
        return <ImageDisplay isLoading={true} imageBase64="" />;
      case GameState.ERROR:
        return (
          <div className="text-center p-8 bg-slate-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-red-400 mb-4">An Error Occurred</h2>
            <p className="text-slate-300 mb-6">{error}</p>
            <button
              onClick={fetchNewAnimal}
              className="bg-emerald-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-emerald-600 transition-colors duration-300 flex items-center justify-center mx-auto"
            >
              <ArrowPathIcon className="h-5 w-5 mr-2" />
              Try Again
            </button>
          </div>
        );
      case GameState.GUESSING:
      case GameState.REVEALED:
        return (
          <>
            <ImageDisplay isLoading={false} imageBase64={imageBase64} />
            <div className="w-full mt-6 space-y-6">
              <GuessInput
                userGuess={userGuess}
                setUserGuess={setUserGuess}
                handleGuessSubmit={handleGuessSubmit}
                isVerifying={isVerifying}
                isRevealed={gameState === GameState.REVEALED}
              />
              <FeedbackDisplay
                feedback={feedback}
                isCorrect={isCorrect}
                animalName={currentAnimal}
                isRevealed={gameState === GameState.REVEALED}
              />
              {gameState === GameState.REVEALED && (
                <div className="text-center">
                  <button
                    onClick={fetchNewAnimal}
                    className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-opacity-75 transition-all duration-300 text-lg shadow-lg flex items-center justify-center mx-auto"
                  >
                     <ArrowPathIcon className="h-6 w-6 mr-3 animate-spin_slow" />
                    Next Animal
                  </button>
                </div>
              )}
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <Header score={score} />
        <main className="mt-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}