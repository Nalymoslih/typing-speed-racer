import React from 'react';

interface StatsBarProps {
  wpm: number;
  accuracy: number;
  timeLeft: number;
  progress: number;
}

export const StatsBar: React.FC<StatsBarProps> = ({ wpm, accuracy, timeLeft, progress }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = Math.floor(timeLeft % 60);
  const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  const isLow = timeLeft < 10;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-label">WPM</span>
        <span className={`stat-value wpm-value ${wpm > 60 ? 'fast' : ''}`}>{wpm}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">ACCURACY</span>
        <span className={`stat-value ${accuracy < 90 ? 'low-acc' : ''}`}>{accuracy}%</span>
      </div>
      <div className="stat-item timer-item">
        <span className="stat-label">TIME</span>
        <span className={`stat-value timer-value ${isLow ? 'timer-low' : ''}`}>{timeStr}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }}>
          <div className="progress-glow" />
        </div>
        <span className="progress-label">{Math.round(progress)}%</span>
      </div>
    </div>
  );
};
