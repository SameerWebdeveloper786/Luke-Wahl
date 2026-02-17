
import React from 'react';
import { motion } from 'framer-motion';

const Preloader: React.FC = () => {
  const keys = Array.from({ length: 7 });

  return (
    <motion.div
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center"
    >
      <div className="flex gap-1 mb-6">
        {keys.map((_, i) => (
          <motion.div
            key={i}
            className="w-4 h-16 bg-[#F5F5F1] rounded-b-sm"
            animate={{
              height: [64, 80, 64],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[#C5A059] font-serif text-xl tracking-widest italic"
      >
        Tuning your experience...
      </motion.p>
    </motion.div>
  );
};

export default Preloader;
