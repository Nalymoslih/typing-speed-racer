import React from 'react';
import { Difficulty, Duration, GameConfig } from '../types';

interface GameSetupProps {
  config: GameConfig;
  onConfigChange: (config: GameConfig) => void;
  onStart: () => void;
  onShowHistory: () => void;
}

const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];
const durations: Duration[] = [30, 60, 120];

const difficultyLabels: Record<Difficulty, string> = {
  easy: 'ROOKIE',
  medium: 'PRO',
  hard: 'LEGEND',
};

const difficultyDesc: Record<Difficulty, string> = {
  easy: 'Simple words, short sentences',
  medium: 'Complex vocabulary, longer texts',
  hard: 'Technical jargon, punctuation heavy',
};

export const GameSetup: React.FC<GameSetupProps> = ({
  config,
  onConfigChange,
  onStart,
  onShowHistory,
}) => {
  return (
    <div className="setup-screen">
      <div className="setup-header">
        <div className="logo-glow" />
        <h1 className="logo">
          <span className="logo-speed">SPEED</span>
          <span className="logo-racer">RACER</span>
        </h1>
        <p className="tagline">How fast can your fingers fly?</p>
      </div>

      <div className="setup-section">
        <h2 className="section-label">DIFFICULTY</h2>
        <div className="option-grid">
          {difficulties.map((d) => (
            <button
              key={d}
              className={`option-card ${config.difficulty === d ? 'active' : ''} diff-${d}`}
              onClick={() => onConfigChange({ ...config, difficulty: d })}
            >
              <span className="option-title">{difficultyLabels[d]}</span>
              <span className="option-desc">{difficultyDesc[d]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="setup-section">
        <h2 className="section-label">DURATION</h2>
        <div className="option-grid duration-grid">
          {durations.map((d) => (
            <button
              key={d}
              className={`option-card ${config.duration === d ? 'active' : ''}`}
              onClick={() => onConfigChange({ ...config, duration: d })}
            >
              <span className="option-title">{d}s</span>
              <span className="option-desc">{d === 30 ? 'Sprint' : d === 60 ? 'Standard' : 'Endurance'}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="setup-actions">
        <button className="btn-race" onClick={onStart}>
          <span className="btn-race-text">START RACE</span>
          <span className="btn-race-icon">→</span>
        </button>
        <button className="btn-history" onClick={onShowHistory}>
          RACE HISTORY
        </button>
      </div>
    </div>
  );
};
