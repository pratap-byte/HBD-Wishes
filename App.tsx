
import React, { useState } from 'react';
import { AppStage } from './types';
import LandingPage from './components/LandingPage';
import CountdownPage from './components/CountdownPage';
import WishPage from './components/WishPage';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.LANDING);

  const startCountdown = () => setStage(AppStage.COUNTDOWN);
  const finishCountdown = () => setStage(AppStage.CELEBRATION);

  return (
    <div className="min-h-screen bg-rose-50 overflow-hidden relative selection:bg-rose-200">
      <AnimatePresence mode="wait" initial={false}>
        {stage === AppStage.LANDING && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="w-full h-full"
          >
            <LandingPage onStart={startCountdown} />
          </motion.div>
        )}

        {stage === AppStage.COUNTDOWN && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: "circOut" }}
            className="w-full h-full"
          >
            <CountdownPage onFinish={finishCountdown} />
          </motion.div>
        )}

        {stage === AppStage.CELEBRATION && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full"
          >
            <WishPage />
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="fixed bottom-0 w-full p-4 text-center bg-white/10 backdrop-blur-md text-rose-800 text-xs font-bold border-t border-rose-100/30 z-50">
        Developed by Pratap ❤️
      </footer>
    </div>
  );
};

export default App;
