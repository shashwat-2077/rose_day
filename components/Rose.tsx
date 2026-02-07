
import React from 'react';

const Sparkle: React.FC<{ style: React.CSSProperties }> = ({ style }) => {
  return (
    <div 
      className="absolute w-2 h-2 bg-yellow-300 rounded-full motion-safe:animate-sparkle"
      style={style}
    />
  );
};

const Rose: React.FC = () => {
  const sparkles = [
    { top: '10%', left: '20%', animationDelay: '0s' },
    { top: '25%', left: '80%', animationDelay: '0.3s' },
    { top: '80%', left: '10%', animationDelay: '0.6s' },
    { top: '75%', left: '90%', animationDelay: '0.9s' },
    { top: '50%', left: '0%', animationDelay: '1.2s' },
  ];

  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64">
      {sparkles.map((sparkle, i) => (
        <Sparkle key={i} style={sparkle} />
      ))}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="rosePetalGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBE2E5" />
            <stop offset="80%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#BE123C" />
          </radialGradient>
          <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4d7c0f" />
            <stop offset="100%" stopColor="#84cc16" />
          </linearGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Stem */}
        <path d="M100 110 V 200" stroke="#3f6212" strokeWidth="6" />
        
        {/* Leaves */}
        <path d="M100 155 C 130 140, 145 165, 105 180 Q 120 165 100 155" fill="url(#leafGradient)" transform="rotate(10 100 155)" />
        <path d="M100 140 C 70 125, 55 150, 95 165 Q 80 150 100 140" fill="url(#leafGradient)" transform="rotate(-15 100 140)" />

        {/* Rose Bloom - Multiple layers for detail */}
        <g transform="translate(100, 85)" filter="url(#softGlow)">
          {/* Back petals */}
          <path d="M0 -35 C 40 -60, 50 10, 0 15 C -50 10, -40 -60, 0 -35 Z" fill="url(#rosePetalGradient)" opacity="0.6" transform="rotate(15)" />
          <path d="M0 -35 C 40 -60, 50 10, 0 15 C -50 10, -40 -60, 0 -35 Z" fill="url(#rosePetalGradient)" opacity="0.6" transform="rotate(-15) scale(0.95)" />
          
          {/* Mid petals */}
          <path d="M0 -30 C 35 -50, 40 5, 0 10 C -40 5, -35 -50, 0 -30 Z" fill="url(#rosePetalGradient)" transform="rotate(45) scale(0.8)" />
          <path d="M0 -30 C 35 -50, 40 5, 0 10 C -40 5, -35 -50, 0 -30 Z" fill="url(#rosePetalGradient)" transform="rotate(-45) scale(0.75)" />

          {/* Front petals */}
          <path d="M0 -25 C 20 -45, 30 -5, 0 5 C -30 -5, -20 -45, 0 -25 Z" fill="url(#rosePetalGradient)" transform="rotate(80) scale(0.6)" />
          <path d="M0 -25 C 20 -45, 30 -5, 0 5 C -30 -5, -20 -45, 0 -25 Z" fill="url(#rosePetalGradient)" transform="rotate(-90) scale(0.55)" />
          <path d="M0 -25 C 20 -45, 30 -5, 0 5 C -30 -5, -20 -45, 0 -25 Z" fill="url(#rosePetalGradient)" transform="scale(0.5)" />

          {/* Center swirl */}
          <path d="M0 -10 C 10 -20, 15 0, 0 0 C -15 0, -10 -20, 0 -10 Z" fill="#fecdd3" transform="rotate(20) scale(0.4)" />
          <circle cx="0" cy="0" r="5" fill="#be123c" />
        </g>
      </svg>
    </div>
  );
};

export default Rose;
