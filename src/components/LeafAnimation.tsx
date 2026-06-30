import React from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  type: 'lemon' | 'leaf';
  size: number;
  left: string;
  delay: number;
  duration: number;
  rotateStart: number;
  rotateEnd: number;
  swayAmplitude: number;
}

export const LeafAnimation: React.FC = () => {
  // Generate a static array of values to avoid hydration mismatch
  const particles: Particle[] = [
    { id: 1, type: 'lemon', size: 30, left: '5%', delay: 0, duration: 18, rotateStart: 0, rotateEnd: 360, swayAmplitude: 20 },
    { id: 2, type: 'leaf', size: 20, left: '15%', delay: 3, duration: 22, rotateStart: 45, rotateEnd: 210, swayAmplitude: 30 },
    { id: 3, type: 'lemon', size: 40, left: '28%', delay: 1, duration: 25, rotateStart: 90, rotateEnd: -270, swayAmplitude: 15 },
    { id: 4, type: 'leaf', size: 15, left: '42%', delay: 7, duration: 16, rotateStart: 180, rotateEnd: 360, swayAmplitude: 25 },
    { id: 5, type: 'lemon', size: 25, left: '55%', delay: 4, duration: 20, rotateStart: 10, rotateEnd: 190, swayAmplitude: 18 },
    { id: 6, type: 'leaf', size: 24, left: '68%', delay: 2, duration: 24, rotateStart: 120, rotateEnd: 290, swayAmplitude: 35 },
    { id: 7, type: 'lemon', size: 35, left: '80%', delay: 5, duration: 21, rotateStart: 60, rotateEnd: -120, swayAmplitude: 22 },
    { id: 8, type: 'leaf', size: 18, left: '92%', delay: 8, duration: 19, rotateStart: 0, rotateEnd: 180, swayAmplitude: 28 },
    { id: 9, type: 'leaf', size: 22, left: '10%', delay: 11, duration: 23, rotateStart: 30, rotateEnd: 330, swayAmplitude: 20 },
    { id: 10, type: 'lemon', size: 28, left: '50%', delay: 10, duration: 17, rotateStart: 140, rotateEnd: 440, swayAmplitude: 15 },
    { id: 11, type: 'leaf', size: 16, left: '75%', delay: 13, duration: 26, rotateStart: 80, rotateEnd: -180, swayAmplitude: 30 },
    { id: 12, type: 'lemon', size: 32, left: '88%', delay: 6, duration: 22, rotateStart: 250, rotateEnd: 20, swayAmplitude: 25 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => {
        const isLemon = p.type === 'lemon';
        return (
          <motion.div
            key={p.id}
            className="absolute bottom-[-100px]"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              opacity: 0.15,
            }}
            animate={{
              y: '-110vh',
              x: [0, p.swayAmplitude, -p.swayAmplitude, 0],
              rotate: [p.rotateStart, (p.rotateStart + p.rotateEnd) / 2, p.rotateEnd],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
              times: [0, 0.33, 0.66, 1],
            }}
          >
            {isLemon ? (
              // Lemon slice SVG
              <svg viewBox="0 0 100 100" className="w-full h-full fill-amber-400 dark:fill-yellow-500">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-amber-400 dark:text-yellow-500" />
                <circle cx="50" cy="50" r="40" className="opacity-90" />
                <circle cx="50" cy="50" r="3" fill="white" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <path
                    key={i}
                    d="M 50 50 L 50 12 A 38 38 0 0 1 76.8 23.2 Z"
                    fill="white"
                    className="opacity-70"
                    transform={`rotate(${i * 45} 50 50)`}
                  />
                ))}
              </svg>
            ) : (
              // Mint leaf SVG
              <svg viewBox="0 0 100 100" className="w-full h-full fill-emerald-500/80 dark:fill-emerald-600/80">
                <path d="M 50 10 C 15 35 15 65 50 90 C 85 65 85 35 50 10 Z" />
                <path d="M 50 10 L 50 90" stroke="white" strokeWidth="4" className="opacity-40" />
                <path d="M 50 30 Q 30 40 20 45" stroke="white" strokeWidth="2.5" fill="none" className="opacity-30" />
                <path d="M 50 50 Q 32 60 25 65" stroke="white" strokeWidth="2.5" fill="none" className="opacity-30" />
                <path d="M 50 40 Q 70 50 80 55" stroke="white" strokeWidth="2.5" fill="none" className="opacity-30" />
                <path d="M 50 60 Q 68 70 75 75" stroke="white" strokeWidth="2.5" fill="none" className="opacity-30" />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
