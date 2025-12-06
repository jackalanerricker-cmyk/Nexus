import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // Safety timeout to ensure transition happens even if intervals are wonky
          setTimeout(() => {
            onComplete();
          }, 500); 
          return 100;
        }
        // Randomize increment for "hacking" feel
        return Math.min(prev + Math.floor(Math.random() * 10) + 1, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#030305] flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="w-full max-w-md px-6 relative">
        {/* Decorative Grid Lines */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        
        <div className="flex justify-between items-end mb-2 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
          <span>System Initialization</span>
          <span>{progress}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-[2px] bg-zinc-800 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </div>

        {/* Decrypting Text Effect */}
        <div className="mt-8 text-center h-6">
          <span className="font-display text-sm tracking-[0.3em] text-zinc-300">
             {progress < 30 && "ESTABLISHING UPLINK..."}
             {progress >= 30 && progress < 70 && "LOADING NEURAL ASSETS..."}
             {progress >= 70 && progress < 100 && "CALIBRATING SPLINE ENGINE..."}
             {progress === 100 && "ACCESS GRANTED"}
          </span>
        </div>
      </div>

      {/* Background Subtle Pulse */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
         <motion.div 
           animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
           transition={{ duration: 3, repeat: Infinity }}
           className="w-[500px] h-[500px] rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-[100px]"
         />
      </div>
    </motion.div>
  );
};