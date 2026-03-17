import React, { useEffect, useState } from 'react';
import { RaceResult } from '../types';
import { KeyboardHeatmap } from './KeyboardHeatmap';

interface ResultsScreenProps {
  result: RaceResult;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  result,
  onPlayAgain,
  onBackToMenu,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const getRank = (wpm: number): { label: string; color: string } => {
    if (wpm >= 120) return { label: 'LEGENDARY', color: '#ffd700' };
    if (wpm >= 90) return { label: 'BLAZING', color: '#ff3cac' };
    if (wpm >= 60) return { label: 'SWIFT', color: '#00f0ff' };
    if (wpm >= 40) return { label: 'STEADY', color: '#7b61ff' };
    return { label: 'WARMING UP', color: '#666' };
  };

  const rank = getRank(result.wpm);

  return (
    <div className={`results-screen ${visible ? 'visible' : ''}`}>
      <div className="results-rank" style={{ color: rank.color }}>
        {rank.label}
      </div>

      <div className="results-wpm">
        <span className="results-wpm-number">{result.wpm}</span>
        <span className="results-wpm-label">WPM</span>
      </div>

      <div className="results-grid">
        <div className="result-card">
          <span className="result-card-value">{result.accuracy}%</span>
          <span className="result-card-label">Accuracy</span>
        </div>
        <div className="result-card">
          <span className="result-card-value">{result.timeElapsed}s</span>
          <span className="result-card-label">Time</span>
        </div>
        <div className="result-card">
          <span className="result-card-value">{result.totalChars}</span>
          <span className="result-card-label">Characters</span>
        </div>
        <div className="result-card">
          <span className="result-card-value accent-error">{result.errorChars}</span>
          <span className="result-card-label">Errors</span>
        </div>
      </div>

      {Object.keys(result.errorKeys).length > 0 && (
        <KeyboardHeatmap errorKeys={result.errorKeys} />
      )}

      <div className="results-actions">
        <button className="btn-race" onClick={onPlayAgain}>
          <span className="btn-race-text">RACE AGAIN</span>
          <span className="btn-race-icon">↻</span>
        </button>
        <button className="btn-history" onClick={onBackToMenu}>
          BACK TO MENU
        </button>
      </div>
    </div>
  );
};
