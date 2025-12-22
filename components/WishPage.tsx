
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WISH_MESSAGE, PHOTOS, NANBIYE_URL } from '../constants';
import confetti from 'canvas-confetti';

const SparkleEffect: React.FC = () => {
  const particles = Array.from({ length: 15 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {particles.map((_, i) => (
        <div
          key={i}
          className="absolute text-rose-300 opacity-40 gpu-accel animate-sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        >
          {i % 2 === 0 ? '✨' : '❤️'}
        </div>
      ))}
    </div>
  );
};

const WishPage: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Initial burst of joy
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#e11d48', '#fb7185', '#ffffff']
    });

    // Auto-play attempt
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => console.log("User interaction required for audio"));
    }

    const end = Date.now() + (30 * 1000);
    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#e11d48', '#fb7185']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#e11d48', '#fb7185']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row p-0 gap-0 overflow-hidden">
      <audio ref={audioRef} src={NANBIYE_URL} loop />

      {/* Sidebar Image Marquee */}
      <div className="w-full md:w-4/12 h-64 md:h-screen relative overflow-hidden bg-rose-50 flex-shrink-0 border-r border-rose-100 z-20">
        <div className="marquee-content flex flex-col animate-marquee">
          {[...PHOTOS, ...PHOTOS, ...PHOTOS].map((photo, index) => (
            <div key={index} className="w-full aspect-[3/4] overflow-hidden flex-shrink-0 border-b-2 border-white">
              <img 
                src={photo.url} 
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-rose-100/20 via-transparent to-rose-100/20 shadow-inner"></div>
      </div>

      {/* Main Content Area */}
      <div className="w-full md:w-8/12 h-[calc(100vh-16rem)] md:h-screen overflow-y-auto relative scroll-smooth bg-white custom-scrollbar">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <SparkleEffect />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto px-8 py-20 md:px-12 md:py-32 relative z-10"
        >
          <header className="mb-12">
            <span className="text-rose-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">To my wonderful friend</span>
            <h1 className="text-6xl md:text-8xl font-romantic text-rose-600 mb-6 leading-tight">Ananthika</h1>
            <div className="h-1.5 w-20 bg-rose-500/30 rounded-full"></div>
          </header>

          <article className="space-y-12">
            {WISH_MESSAGE.split('\n\n').map((para, i) => (
              <motion.p 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-gray-800 text-lg md:text-2xl leading-relaxed font-serif italic"
              >
                {para}
              </motion.p>
            ))}
          </article>

          <div className="mt-20 pt-10 border-t border-rose-50 text-rose-300 font-romantic text-3xl">
            Stay Beautiful Always. ✨
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        @keyframes sparkle {
          0%, 100% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1); opacity: 0.6; }
        }
        .animate-sparkle {
          animation: sparkle linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #fb7185;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default WishPage;
