import { useState, useCallback, useRef, useEffect } from 'react';
import { GameState, GameConfig, RaceResult } from '../types';
import { getRandomPassage } from '../data/passages';

interface TypingGameState {
  gameState: GameState;
  passage: string;
  typed: string;
  countdown: number;
  timeLeft: number;
  wpm: number;
  accuracy: number;
  progress: number;
  errorKeys: Record<string, number>;
  correctChars: number;
  errorChars: number;
}

export function useTypingGame(config: GameConfig) {
  const [state, setState] = useState<TypingGameState>({
    gameState: 'setup',
    passage: getRandomPassage(config.difficulty),
    typed: '',
    countdown: 3,
    timeLeft: config.duration,
    wpm: 0,
    accuracy: 100,
    progress: 0,
    errorKeys: {},
    correctChars: 0,
    errorChars: 0,
  });

  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const countdownRef = useRef<ReturnType<typeof setInterval>>(undefined);

  const resetGame = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(countdownRef.current);
    setState({
      gameState: 'setup',
      passage: getRandomPassage(config.difficulty),
      typed: '',
      countdown: 3,
      timeLeft: config.duration,
      wpm: 0,
      accuracy: 100,
      progress: 0,
      errorKeys: {},
      correctChars: 0,
      errorChars: 0,
    });
  }, [config.difficulty, config.duration]);

  const startCountdown = useCallback(() => {
    setState((s) => ({ ...s, gameState: 'countdown', countdown: 3 }));

    let count = 3;
    countdownRef.current = setInterval(() => {
      count--;
      if (count <= 0) {
        clearInterval(countdownRef.current);
        startTimeRef.current = Date.now();
        setState((s) => ({
          ...s,
          gameState: 'racing',
          countdown: 0,
          timeLeft: config.duration,
        }));

        timerRef.current = setInterval(() => {
          setState((s) => {
            const elapsed = (Date.now() - startTimeRef.current) / 1000;
            const newTimeLeft = Math.max(0, config.duration - elapsed);
            if (newTimeLeft <= 0) {
              clearInterval(timerRef.current);
              return { ...s, timeLeft: 0, gameState: 'finished' };
            }
            return { ...s, timeLeft: newTimeLeft };
          });
        }, 100);
      } else {
        setState((s) => ({ ...s, countdown: count }));
      }
    }, 1000);
  }, [config.duration]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      setState((prev) => {
        if (prev.gameState !== 'racing') return prev;
        if (e.ctrlKey || e.metaKey || e.altKey) return prev;

        let newTyped = prev.typed;
        let newErrorKeys = { ...prev.errorKeys };
        let newCorrectChars = prev.correctChars;
        let newErrorChars = prev.errorChars;

        if (e.key === 'Backspace') {
          newTyped = prev.typed.slice(0, -1);
        } else if (e.key.length === 1) {
          newTyped = prev.typed + e.key;
          const idx = prev.typed.length;
          if (idx < prev.passage.length) {
            if (e.key === prev.passage[idx]) {
              newCorrectChars = prev.correctChars + 1;
            } else {
              newErrorChars = prev.errorChars + 1;
              const expected = prev.passage[idx];
              newErrorKeys[expected] = (newErrorKeys[expected] || 0) + 1;
            }
          }
        } else {
          return prev;
        }

        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        const totalTyped = newCorrectChars + newErrorChars;
        const wpm = elapsed > 0 ? Math.round((newCorrectChars / 5) / (elapsed / 60)) : 0;
        const accuracy = totalTyped > 0 ? Math.round((newCorrectChars / totalTyped) * 100) : 100;
        const progress = Math.min(100, (newTyped.length / prev.passage.length) * 100);

        const finished = newTyped.length >= prev.passage.length;
        if (finished) {
          clearInterval(timerRef.current);
        }

        return {
          ...prev,
          typed: newTyped,
          wpm,
          accuracy,
          progress,
          errorKeys: newErrorKeys,
          correctChars: newCorrectChars,
          errorChars: newErrorChars,
          gameState: finished ? 'finished' : prev.gameState,
          timeLeft: finished
            ? config.duration - elapsed
            : prev.timeLeft,
        };
      });
    },
    [config.duration]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearInterval(countdownRef.current);
    };
  }, []);

  const getResult = useCallback((): RaceResult => {
    const elapsed = config.duration - state.timeLeft;
    return {
      id: Date.now().toString(36),
      date: new Date().toISOString(),
      wpm: state.wpm,
      accuracy: state.accuracy,
      difficulty: config.difficulty,
      duration: config.duration,
      timeElapsed: Math.round(elapsed * 10) / 10,
      totalChars: state.correctChars + state.errorChars,
      correctChars: state.correctChars,
      errorChars: state.errorChars,
      errorKeys: state.errorKeys,
    };
  }, [state, config]);

  return { ...state, startCountdown, resetGame, getResult };
}
