import React from 'react';

interface KeyboardHeatmapProps {
  errorKeys: Record<string, number>;
}

const rows = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  [' '],
];

export const KeyboardHeatmap: React.FC<KeyboardHeatmapProps> = ({ errorKeys }) => {
  const maxErrors = Math.max(1, ...Object.values(errorKeys));

  const getHeat = (key: string): number => {
    const errors = errorKeys[key] || 0;
    return errors / maxErrors;
  };

  const getColor = (heat: number): string => {
    if (heat === 0) return 'var(--key-bg)';
    const r = Math.round(255 * heat);
    const g = Math.round(60 * (1 - heat));
    const b = Math.round(180 * (1 - heat));
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="keyboard-heatmap">
      <h3 className="heatmap-title">ERROR HEATMAP</h3>
      <div className="keyboard">
        {rows.map((row, ri) => (
          <div key={ri} className="keyboard-row">
            {row.map((key) => {
              const heat = getHeat(key);
              const errors = errorKeys[key] || 0;
              return (
                <div
                  key={key}
                  className={`key ${key === ' ' ? 'key-space' : ''} ${heat > 0 ? 'key-error' : ''}`}
                  style={{ backgroundColor: getColor(heat) }}
                  title={errors > 0 ? `${errors} error${errors > 1 ? 's' : ''}` : ''}
                >
                  <span className="key-label">{key === ' ' ? 'SPACE' : key.toUpperCase()}</span>
                  {errors > 0 && <span className="key-count">{errors}</span>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="heatmap-legend">
        <span>No errors</span>
        <div className="legend-gradient" />
        <span>Most errors</span>
      </div>
    </div>
  );
};
