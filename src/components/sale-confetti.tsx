'use client';

import React, { useEffect, useState } from 'react';
import { useSimulation } from '@/contexts/simulation-context';

export default function SaleConfetti() {
  const { showConfetti } = useSimulation();
  const [confettiPieces, setConfettiPieces] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    if (showConfetti) {
      const pieces = Array.from({ length: 150 }).map(() => ({
        left: `${Math.random() * 100}vw`,
        animationDelay: `${Math.random() * 4}s`,
        backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
        transform: `scale(${Math.random() * 0.75 + 0.5}) rotate(${Math.random() * 360}deg)`,
      }));
      setConfettiPieces(pieces);
    }
  }, [showConfetti]);

  if (!showConfetti) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="confetti-container">
        {confettiPieces.map((style, i) => (
          <div key={i} className="absolute w-[10px] h-[10px] opacity-0 animate-fall" style={style}></div>
        ))}
      </div>
      <h1 className="text-6xl sm:text-8xl font-extrabold text-white animate-cha-ching-text drop-shadow-lg [text-shadow:_0_4px_8px_rgba(0,0,0,0.4)]">
        CHA-CHING!
      </h1>
      <p className="mt-4 text-xl sm:text-2xl text-green-300 font-semibold animate-fade-in-up">You made a sale!</p>
    </div>
  );
}
