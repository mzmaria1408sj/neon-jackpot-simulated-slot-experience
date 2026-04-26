import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SymbolType, SLOT_SYMBOLS } from '@/lib/slot-engine';
import { cn } from '@/lib/utils';
interface SlotReelProps {
  symbols: SymbolType[];
  spinning: boolean;
  delay: number;
}
export function SlotReel({ symbols, spinning, delay }: SlotReelProps) {
  const placeholderSymbols = React.useMemo(() => {
    return Array.from({ length: 15 }).map(() =>
      SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)]
    );
  }, []);
  return (
    <div className="relative w-full h-[360px] overflow-hidden border-x border-white/5 bg-black/20">
      <AnimatePresence mode="wait">
        {spinning ? (
          <motion.div
            key="spinning"
            initial={{ translateY: '0%' }}
            animate={{ translateY: '-100%' }}
            transition={{
              duration: 0.1,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex flex-col items-center blur-[4px]"
          >
            {placeholderSymbols.map((s, i) => (
              <div key={i} className="h-[120px] flex items-center justify-center text-5xl">
                {s.icon}
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="stopped"
            initial={{ translateY: '-40%' }}
            animate={{ translateY: '0%' }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 15,
              mass: 1.2,
              bounce: 0.5,
              delay: delay
            }}
            className="flex flex-col items-center"
          >
            {symbols.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + (i * 0.05) }}
                className={cn(
                  "h-[120px] w-full flex items-center justify-center text-6xl drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]",
                  "transition-transform duration-300 hover:scale-110 cursor-default"
                )}
              >
                {s.icon}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      <div className="absolute inset-0 pointer-events-none border-y border-white/10" />
    </div>
  );
}