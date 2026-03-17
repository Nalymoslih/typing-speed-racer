import React from 'react';
import { RaceResult } from '../types';

interface RaceHistoryProps {
  history: RaceResult[];
  onBack: () => void;
  onClear: () => void;
}

export const RaceHistory: React.FC<RaceHistoryProps> = ({ history, onBack, onClear }) => {
  const bestWpm = history.length > 0 ? Math.max(...history.map((r) => r.wpm)) : 0;
  const avgWpm =
    history.length > 0 ? Math.round(history.reduce((s, r) => s + r.wpm, 0) / history.length) : 0;
  const avgAcc =
    history.length > 0
      ? Math.round(history.reduce((s, r) => s + r.accuracy, 0) / history.length)
      : 0;

  return (
    <div className="history-screen">
      <div className="history-header">
        <button className="btn-back" onClick={onBack}>
          ← BACK
        </button>
        <h2 className="history-title">RACE LOG</h2>
        {history.length > 0 && (
          <button className="btn-clear" onClick={onClear}>
            CLEAR
          </button>
        )}
      </div>

      {history.length > 0 && (
        <div className="history-summary">
          <div className="summary-stat">
            <span className="summary-value">{history.length}</span>
            <span className="summary-label">Races</span>
          </div>
          <div className="summary-stat">
            <span className="summary-value best-wpm">{bestWpm}</span>
            <span className="summary-label">Best WPM</span>
          </div>
          <div className="summary-stat">
            <span className="summary-value">{avgWpm}</span>
            <span className="summary-label">Avg WPM</span>
          </div>
          <div className="summary-stat">
            <span className="summary-value">{avgAcc}%</span>
            <span className="summary-label">Avg Accuracy</span>
          </div>
        </div>
      )}

      <div className="history-list">
        {history.length === 0 ? (
          <div className="history-empty">
            <p>No races yet. Get out there and type!</p>
          </div>
        ) : (
          history
            .slice()
            .reverse()
            .map((race) => (
              <div key={race.id} className="history-row">
                <div className="history-row-main">
                  <span className="history-wpm">{race.wpm} WPM</span>
                  <span className={`history-diff diff-${race.difficulty}`}>
                    {race.difficulty.toUpperCase()}
                  </span>
                </div>
                <div className="history-row-detail">
                  <span>{race.accuracy}% acc</span>
                  <span>{race.duration}s</span>
                  <span>{new Date(race.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};
