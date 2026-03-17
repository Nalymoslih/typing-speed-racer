import React, { useRef, useEffect } from 'react';

interface TypingAreaProps {
  passage: string;
  typed: string;
  gameState: string;
}

export const TypingArea: React.FC<TypingAreaProps> = ({ passage, typed, gameState }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (cursorRef.current && containerRef.current) {
      const cursor = cursorRef.current;
      const container = containerRef.current;
      const cursorTop = cursor.offsetTop;
      const containerHeight = container.clientHeight;
      const scrollTarget = cursorTop - containerHeight / 2 + 20;
      container.scrollTo({ top: Math.max(0, scrollTarget), behavior: 'smooth' });
    }
  }, [typed]);

  const chars = passage.split('').map((char, i) => {
    let className = 'char upcoming';
    if (i < typed.length) {
      className = typed[i] === char ? 'char correct' : 'char error';
    } else if (i === typed.length) {
      className = 'char current';
    }
    return (
      <span key={i} className={className} ref={i === typed.length ? cursorRef : undefined}>
        {char === ' ' && i < typed.length && typed[i] !== char ? '·' : char}
      </span>
    );
  });

  return (
    <div className="typing-area-wrapper">
      <div className="typing-area" ref={containerRef}>
        <div className="passage-text">{chars}</div>
      </div>
      {gameState === 'racing' && (
        <div className="typing-hint">Just start typing — no need to click</div>
      )}
    </div>
  );
};
