
import React from 'react';

const PetalBurst: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const petals = Array.from({ length: 5 });

  return (
    <div 
      className="absolute pointer-events-none z-50 motion-safe:animate-burst"
      style={{ top: y, left: x, transform: 'translate(-50%, -50%)' }}
    >
      {petals.map((_, i) => (
        <svg
          key={i}
          className="absolute w-6 h-6 text-rose-400"
          style={{
            transform: `rotate(${i * 72}deg) translate(15px)`,
            opacity: 0.8,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12c0 1.4.29 2.72.82 3.91.51-1.23 1.28-2.35 2.27-3.34C6.06 11.6 7.18 10.83 8.41 10.32 9.53 9.77 10.74 9.5 12 9.5s2.47.27 3.59.82c1.23.51 2.35 1.28 3.34 2.27.99.99 1.76 2.11 2.27 3.34.53-1.19.82-2.51.82-3.91C22 6.48 17.52 2 12 2z"></path>
        </svg>
      ))}
    </div>
  );
};

export default PetalBurst;
