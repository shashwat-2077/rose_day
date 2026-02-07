
import React, { useRef, useEffect } from 'react';

const WORDS = [
  "cute", "beautiful", "angel", "my love", "sweetheart", 
  "gorgeous", "princess", "sunshine", "darling", "love you",
  "my world", "beloved", "dearest", "honey", "my everything"
];

const FloatingWords: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<Array<{
    el: HTMLSpanElement;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
  }>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;

    const initWords = () => {
      wordsRef.current = [];
      container.innerHTML = '';
      const wordCount = Math.min(25, Math.floor(window.innerWidth / 50));
      for (let i = 0; i < wordCount; i++) {
        const span = document.createElement('span');
        span.textContent = WORDS[Math.floor(Math.random() * WORDS.length)];
        span.className = "absolute text-rose-300/30 font-cursive select-none";
        
        const size = 20 + Math.random() * 30;
        span.style.fontSize = `${size}px`;

        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        const angle = Math.random() * 2 * Math.PI;
        const speed = 0.1 + Math.random() * 0.2;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;

        container.appendChild(span);
        wordsRef.current.push({ el: span, x, y, vx, vy, size });
      }
    };

    const animate = () => {
      const { innerWidth, innerHeight } = window;
      wordsRef.current.forEach(word => {
        word.x += word.vx;
        word.y += word.vy;

        if (word.x > innerWidth + word.size) word.x = -word.size;
        if (word.x < -word.size) word.x = innerWidth + word.size;
        if (word.y > innerHeight + word.size) word.y = -word.size;
        if (word.y < -word.size) word.y = innerHeight + word.size;

        word.el.style.transform = `translate(${word.x}px, ${word.y}px)`;
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    
    initWords();
    animate();

    const handleResize = () => {
        initWords();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

export default FloatingWords;
