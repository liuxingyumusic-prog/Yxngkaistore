
import React, { useMemo } from 'react';

interface Particle {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: string;
  opacity: number;
  color: string;
  blur: string;
  sway: string;
}

const Snowfall: React.FC = () => {
  const particles = useMemo(() => {
    const count = 80; // Increased count for better visibility
    const result: Particle[] = [];
    const colors = ['#FFFFFF', '#FFF0F5', '#FFE4E1', '#FFFAF0'];

    for (let i = 0; i < count; i++) {
      const sizeBase = Math.random();
      let size = '2px';
      let opacity = 0.6; // Increased base opacity
      
      if (sizeBase > 0.8) { 
        size = `${Math.random() * 4 + 4}px`; // Larger flakes
        opacity = Math.random() * 0.3 + 0.6; // 0.6 to 0.9
      } else if (sizeBase > 0.4) {
        size = `${Math.random() * 2 + 2}px`;
        opacity = Math.random() * 0.2 + 0.5; // 0.5 to 0.7
      } else {
        size = `${Math.random() * 1.5 + 1}px`;
        opacity = Math.random() * 0.2 + 0.4; // 0.4 to 0.6
      }

      result.push({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: `${10 + Math.random() * 20}s`, // Varied speed
        delay: `-${Math.random() * 30}s`,
        size,
        opacity,
        color: colors[Math.floor(Math.random() * colors.length)],
        blur: sizeBase > 0.8 ? '0.5px' : '0px', // Sharper for visibility
        sway: `${Math.random() * 40 - 20}px`, // Horizontal drift range
      });
    }
    return result;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[200] overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="snowflake-v2 absolute rounded-full shadow-[0_0_5px_rgba(255,255,255,0.8)]"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
            filter: p.blur !== '0px' ? `blur(${p.blur})` : 'none',
            animation: `fall-smooth ${p.duration} linear infinite`,
            animationDelay: p.delay,
            '--sway-amount': p.sway,
            willChange: 'transform, opacity',
          } as React.CSSProperties}
        />
      ))}
      <style>{`
        @keyframes fall-smooth {
          0% {
            transform: translate3d(0, -10vh, 0);
            opacity: 0;
          }
          10% {
            opacity: inherit;
          }
          25% {
            transform: translate3d(var(--sway-amount), 25vh, 0);
          }
          50% {
            transform: translate3d(calc(var(--sway-amount) * -1), 50vh, 0);
          }
          75% {
            transform: translate3d(var(--sway-amount), 75vh, 0);
          }
          90% {
            opacity: inherit;
          }
          100% {
            transform: translate3d(0, 110vh, 0);
            opacity: 0;
          }
        }
        .snowflake-v2 {
          backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
};

export default Snowfall;
