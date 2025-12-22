
import React from 'react';
import { motion } from 'framer-motion';
import FloatingHearts from './FloatingHearts';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const playClickSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    audio.play().catch(() => {});
    onStart();
  };

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center bg-rose-50 overflow-hidden">
      <FloatingHearts />
      
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-12 z-10 px-4"
      >
        <h1 className="text-3xl md:text-5xl font-cursive text-rose-600 mb-2">
          A Celebration of
        </h1>
        <h2 className="text-6xl md:text-9xl font-black text-rose-500 tracking-tighter uppercase italic drop-shadow-md">
          Ananthika
        </h2>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={playClickSound}
        className="relative group z-10 cursor-pointer flex items-center justify-center outline-none"
      >
        {/* Heart Glow */}
        <div className="absolute inset-0 bg-rose-400 rounded-full opacity-20 group-hover:opacity-40 blur-3xl transition-opacity duration-300"></div>
        
        {/* Heart Shape Button */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg 
            viewBox="0 0 24 24" 
            className="absolute w-full h-full fill-rose-600 drop-shadow-2xl animate-heartbeat"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="z-20 flex flex-col items-center justify-center text-white select-none pointer-events-none -mt-2">
            <span className="font-romantic text-4xl md:text-5xl mb-0 drop-shadow-md">Click</span>
            <span className="font-romantic text-xl md:text-2xl opacity-90 -mt-1">here</span>
          </div>
        </div>
      </motion.button>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-rose-400 font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs"
      >
        Tap the heart for your surprise
      </motion.p>

      <style>{`
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
