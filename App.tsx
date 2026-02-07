
import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import FloatingWords from './components/FloatingWords';
import Rose from './components/Rose';
import PetalBurst from './components/PetalBurst';

// --- CUSTOMIZATION ---
// Change your partner's name here
const PARTNER_NAME = "Simply";

// Change the romantic paragraph here
const ROMANTIC_PARAGRAPH = `You've filled my world with the fragrance of a thousand roses. Every moment with you is a beautiful dream I never want to wake up from.`;

// Add your sweet compliments for the "Love Note" section here
const LOVE_NOTES = [
  "Your smile is my sunshine on a cloudy day.",
  "You have the kindest heart I've ever known.",
  "Every day feels like a fairytale because of you.",
  "You're more beautiful than the most perfect rose.",
  "I love the way you laugh.",
  "You make me a better person, just by being you."
];
// --- END CUSTOMIZATION ---

interface Burst {
  id: number;
  x: number;
  y: number;
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4500); // Preloader duration

    return () => clearTimeout(timer);
  }, []);

  const handleInteraction = (e: React.MouseEvent<HTMLDivElement>) => {
    const newBurst = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setBursts(currentBursts => [...currentBursts, newBurst]);
    setTimeout(() => {
      setBursts(currentBursts => currentBursts.filter(b => b.id !== newBurst.id));
    }, 500); // Match burst animation duration
  };

  return (
    <div 
      className="relative min-h-screen w-full overflow-hidden bg-orange-50 text-rose-900"
      onClick={handleInteraction}
    >
      <FloatingWords />
      {bursts.map(burst => (
        <PetalBurst key={burst.id} x={burst.x} y={burst.y} />
      ))}

      {isLoading && <Preloader name={PARTNER_NAME} />}

      <div
        className={`transition-opacity duration-1000 ease-in-out ${
          isLoading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 pt-20 text-center">
          <Rose />
          <h1 className="text-5xl md:text-7xl font-cursive text-rose-500 mt-8 motion-safe:animate-glow">
            Happy Rose Day, dear {PARTNER_NAME} 🌹
          </h1>
          <p className="max-w-md mt-4 text-lg md:text-xl text-rose-800/80">
            {ROMANTIC_PARAGRAPH}
          </p>
        
          <section className="mt-24 w-full max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-cursive text-rose-500">A Love Note For You</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LOVE_NOTES.map((note, index) => (
                <div key={index} className="bg-white/50 backdrop-blur-sm p-4 rounded-lg shadow-md border border-rose-200/50">
                  <p className="text-rose-800">{note}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-24 pb-8">
            <p className="text-2xl md:text-3xl font-cursive text-rose-500">
              Forever yours 💖
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
