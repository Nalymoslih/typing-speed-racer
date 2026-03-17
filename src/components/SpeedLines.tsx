import React, { useMemo } from 'react';

interface SpeedLinesProps {
  active: boolean;
  wpm: number;
}

export const SpeedLines: React.FC<SpeedLinesProps> = ({ active, wpm }) => {
  const lines = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        width: 40 + Math.random() * 160,
        delay: Math.random() * 2,
        duration: 0.4 + Math.random() * 0.8,
        opacity: 0.08 + Math.random() * 0.15,
      })),
    []
  );

  if (!active) return null;

  const intensity = Math.min(wpm / 120, 1);

  return (
    <div className="speed-lines" style={{ opacity: 0.3 + intensity * 0.7 }}>
      {lines.map((line) => (
        <div
          key={line.id}
          className="speed-line"
          style={{
            top: `${line.top}%`,
            width: `${line.width * (0.5 + intensity * 0.5)}px`,
            animationDelay: `${line.delay}s`,
            animationDuration: `${line.duration / (0.5 + intensity * 0.5)}s`,
            opacity: line.opacity,
          }}
        />
      ))}
    </div>
  );
};
