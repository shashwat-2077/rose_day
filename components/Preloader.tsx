import React from 'react';

interface RoseFlowerProps {
  delay: number;
  duration: number;
  startsFromTop: boolean;
}

const RoseFlower: React.FC<RoseFlowerProps> = ({ delay, duration, startsFromTop }) => {
  // FIX: Cast style object to React.CSSProperties to allow for custom CSS properties.
  const style = {
    '--x-drift': `${Math.random() * 20 - 10}vw`, // Sideways drift between -10vw and +10vw
    '--r-start': `${Math.floor(Math.random() * 360)}deg`,
    '--r-end': `${Math.floor(Math.random() * 360) + 360}deg`, // ensure it rotates at least once
    left: `${Math.random() * 100}%`,
    animationName: startsFromTop ? 'float-from-top' : 'float-from-bottom',
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    opacity: Math.random() * 0.5 + 0.3, // Varied opacity for depth
    transform: `scale(${Math.random() * 0.5 + 0.7})`, // Varied size
  } as React.CSSProperties;

  return (
    <svg 
      className="absolute top-0 left-0 w-8 h-8 text-rose-300" 
      style={style}
      viewBox="0 0 24 24" fill="currentColor"
    >
      {/* A more detailed, layered rose flower SVG */}
      <path d="M12 2C9 4 6 7 6 12c0 4 3 6 6 6s6-2 6-6c0-5-3-8-6-10z"/>
      <path d="M12 5c-2 1-4 3-4 7s2 6 4 6 4-2 4-6-2-6-4-7z" opacity="0.7"/>
      <path d="M12 8c-1 1-2 2-2 4s1 3 2 3 2-1 2-4-1-3-2-3z" opacity="0.5"/>
    </svg>
  );
};

const Preloader: React.FC<{ name: string }> = ({ name }) => {
  // Increased number of roses for a lush effect
  const roses = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 15,
    duration: 12 + Math.random() * 10,
    startsFromTop: Math.random() > 0.5, // 50% chance to start from the top
  }));
  
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-orange-50/90 backdrop-blur-sm text-center">
      <style>
        {`
          @keyframes fadeInText {
            0% { opacity: 0; transform: scale(0.9) translateY(10px); }
            70% { opacity: 1; transform: scale(1.05) translateY(-5px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-fade-in-text {
            animation: fadeInText 2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
          }
        `}
      </style>
      <div className="absolute inset-0 overflow-hidden">
        {roses.map(p => <RoseFlower key={p.id} delay={p.delay} duration={p.duration} startsFromTop={p.startsFromTop} />)}
      </div>
      <div className="relative z-10 p-4">
        <p className="text-4xl md:text-5xl font-cursive text-rose-500 motion-safe:animate-fade-in-text">
          A little surprise for you
          <br />
          {name}... 🌹
        </p>
      </div>
    </div>
  );
};

export default Preloader;
