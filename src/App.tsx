import React, { useState, useCallback, useEffect } from 'react';
import { GameConfig, RaceResult, Theme } from './types';
import { useTypingGame } from './hooks/useTypingGame';
import { useLocalStorage } from './hooks/useLocalStorage';
import { GameSetup } from './components/GameSetup';
import { TypingArea } from './components/TypingArea';
import { StatsBar } from './components/StatsBar';
import { ResultsScreen } from './components/ResultsScreen';
import { RaceHistory } from './components/RaceHistory';
import { SpeedLines } from './components/SpeedLines';
import './App.css';

type Screen = 'setup' | 'game' | 'history';

function GameScreen({
  config,
  onResult,
  onBack,
}: {
  config: GameConfig;
  onResult: (r: RaceResult) => void;
  onBack: () => void;
}) {
  const game = useTypingGame(config);
  const [resultSaved, setResultSaved] = useState(false);

  useEffect(() => {
    game.startCountdown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (game.gameState === 'finished' && !resultSaved) {
      setResultSaved(true);
      onResult(game.getResult());
    }
  }, [game.gameState, resultSaved, onResult, game]);

  if (game.gameState === 'countdown') {
    return (
      <div className="countdown-screen">
        <SpeedLines active={false} wpm={0} />
        <div className="countdown-number">{game.countdown}</div>
        <div className="countdown-label">GET READY</div>
      </div>
    );
  }

  if (game.gameState === 'finished') {
    return (
      <ResultsScreen
        result={game.getResult()}
        onPlayAgain={() => {
          setResultSaved(false);
          game.resetGame();
          setTimeout(() => game.startCountdown(), 50);
        }}
        onBackToMenu={onBack}
      />
    );
  }

  return (
    <div className="game-screen">
      <SpeedLines active={game.gameState === 'racing'} wpm={game.wpm} />
      <div className="game-top-bar">
        <button className="btn-quit" onClick={onBack}>
          ✕ QUIT
        </button>
        <span className="game-diff-badge">{config.difficulty.toUpperCase()}</span>
      </div>
      <StatsBar
        wpm={game.wpm}
        accuracy={game.accuracy}
        timeLeft={game.timeLeft}
        progress={game.progress}
      />
      <TypingArea passage={game.passage} typed={game.typed} gameState={game.gameState} />
    </div>
  );
}

function App() {
  const [screen, setScreen] = useState<Screen>('setup');
  const [config, setConfig] = useState<GameConfig>({ difficulty: 'medium', duration: 60 });
  const [history, setHistory] = useLocalStorage<RaceResult[]>('typing-racer-history', []);
  const [theme, setTheme] = useLocalStorage<Theme>('typing-racer-theme', 'dark');
  const [gameKey, setGameKey] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleResult = useCallback(
    (result: RaceResult) => {
      setHistory((prev) => [...prev, result]);
    },
    [setHistory]
  );

  const startGame = useCallback(() => {
    setGameKey((k) => k + 1);
    setScreen('game');
  }, []);

  return (
    <div className="app">
      <button
        className="theme-toggle"
        onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        title="Toggle theme"
      >
        {theme === 'dark' ? '☀' : '☾'}
      </button>

      {screen === 'setup' && (
        <GameSetup
          config={config}
          onConfigChange={setConfig}
          onStart={startGame}
          onShowHistory={() => setScreen('history')}
        />
      )}

      {screen === 'game' && (
        <GameScreen
          key={gameKey}
          config={config}
          onResult={handleResult}
          onBack={() => setScreen('setup')}
        />
      )}

      {screen === 'history' && (
        <RaceHistory
          history={history}
          onBack={() => setScreen('setup')}
          onClear={() => setHistory([])}
        />
      )}
    </div>
  );
}

export default App;
