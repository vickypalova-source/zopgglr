
export enum GameState {
  LOADING,
  GUESSING,
  REVEALED,
  ERROR
}

export interface GuessResult {
  isCorrect: boolean;
  fact: string;
}
