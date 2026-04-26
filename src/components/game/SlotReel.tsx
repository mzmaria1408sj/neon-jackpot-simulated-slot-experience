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
  // To create the infinite spin effect, we show a repeating list when spinning
  const placeholderSymbols = React.useMemo(() => {
    return Array.from({ length: 10 }).map(() => 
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
            className="flex flex-col items-center blur-[2px]"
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
            initial={{ translateY: '-20%' }}
            animate={{ translateY: '0%' }}
            transition={{ 
              type: 'spring', 
              stiffness: 300, 
              damping: 20, 
              delay: delay 
            }}
            className="flex flex-col items-center"
          >
            {symbols.map((s, i) => (
              <div 
                key={i} 
                className={cn(
                  "h-[120px] w-full flex items-center justify-center text-6xl drop-shadow-lg",
                  "transition-transform hover:scale-110 cursor-default"
                )}
              >
                {s.icon}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Gloss Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/40" />
    </div>
  );
}