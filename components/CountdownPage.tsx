
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownPageProps {
  onFinish: () => void;
}

const CountdownPage: React.FC<CountdownPageProps> = ({ onFinish }) => {
  const [count, setCount] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeout(onFinish, 1000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000); 

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-rose-500 via-rose-600 to-rose-700 overflow-hidden relative">
      {/* Optimized background hearts - Reduced count for performance */}
      <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
        <div className="grid grid-cols-4 md:grid-cols-8 gap-16 rotate-12 scale-125">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.div 
              key={i} 
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.4, 0.7, 0.4]
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-white text-4xl gpu-accel"
            >
              ❤️
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 text-center px-6 mb-12"
      >
        <h2 className="text-white text-3xl md:text-5xl font-romantic mb-3 drop-shadow-lg">
          Hold your breath...
        </h2>
        <p className="text-rose-100 text-[10px] md:text-xs uppercase tracking-[0.4em] font-black opacity-80">
          SURPRISE LOADING FOR ANANTHIKA
        </p>
      </motion.div>

      <div className="relative z-10 w-64 h-64 md:w-96 md:h-96 flex items-center justify-center mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={count}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ 
              duration: 0.3,
              ease: "easeOut"
            }}
            className="absolute text-white font-black text-8xl md:text-[12rem] drop-shadow-2xl font-romantic gpu-accel"
          >
            {count > 0 ? count : "👸"}
          </motion.div>
        </AnimatePresence>
        
        <svg className="w-full h-full -rotate-90 filter drop-shadow-2xl">
          <circle
            cx="50%"
            cy="50%"
            r="42%"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="4"
            fill="transparent"
          />
          <motion.circle
            cx="50%"
            cy="50%"
            r="42%"
            stroke="white"
            strokeWidth="5"
            fill="transparent"
            strokeDasharray="283"
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: (283 * (10 - count)) / 10 }}
            transition={{ duration: 1, ease: "linear" }}
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="absolute bottom-32 z-10 text-center px-8">
        <motion.p 
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white/90 font-medium italic text-lg md:text-xl font-serif"
        >
          Something beautiful is coming
        </motion.p>
      </div>

      {/* Simplified Progress Bar */}
      <div className="absolute bottom-16 w-48 md:w-72 h-1 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 11, ease: "linear" }}
          className="h-full bg-white gpu-accel shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        />
      </div>
    </div>
  );
};

export default CountdownPage;
