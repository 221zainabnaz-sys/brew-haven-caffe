import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#140E0C] text-[#F7EFE8]"
        >
          {/* Coffee Cup with Steam */}
          <div className="relative mb-6">
            <div className="flex justify-center space-x-2 absolute -top-8 left-0 right-0">
              <span className="w-1.5 h-6 bg-[#E0874E]/60 rounded-full animate-steam" style={{ animationDelay: '0s' }}></span>
              <span className="w-1.5 h-8 bg-[#E0874E]/80 rounded-full animate-steam" style={{ animationDelay: '0.3s' }}></span>
              <span className="w-1.5 h-6 bg-[#E0874E]/60 rounded-full animate-steam" style={{ animationDelay: '0.6s' }}></span>
            </div>
            
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#C67C4E] to-[#E0874E] p-4 flex items-center justify-center shadow-2xl shadow-[#C67C4E]/30">
              <i className="fa-solid fa-mug-hot text-4xl text-[#FAF7F2]"></i>
            </div>
          </div>

          <h1 className="text-2xl font-bold tracking-wider font-serif-title text-[#F7EFE8]">
            Brew Haven <span className="text-[#E0874E]">Café</span>
          </h1>
          <p className="text-sm text-[#CBBAB0] mt-2 tracking-widest uppercase">
            Fresh Coffee. Fresh Start.
          </p>

          <div className="w-36 h-1 bg-[#2A1F1A] rounded-full mt-6 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="w-full h-full bg-[#E0874E]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
