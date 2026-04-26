import React from 'react';
import { SlotReel } from './SlotReel';
import { Grid, PAYLINES } from '@/shared/slot-logic';
import { motion } from 'framer-motion';
interface SlotBoardProps {
  grid: Grid;
  isSpinning: boolean;
  winningSymbols: { col: number; row: number }[];
  winningLines: number[];
}
export function SlotBoard({ grid, isSpinning, winningSymbols, winningLines }: SlotBoardProps) {
  // Line drawing logic for SVG overlay
  const getLinePath = (lineIdx: number) => {
    const line = PAYLINES[lineIdx];
    const cellWidth = 100 / 5; // percentage
    const cellHeight = 120; // pixels
    return line.map((row, col) => {
      const x = (col * 20) + 10; // center of cell in %
      const y = (row * 120) + 60; // center of cell in pixels
      return `${col === 0 ? 'M' : 'L'} ${x}% ${y}`;
    }).join(' ');
  };
  return (
    <div className="relative p-6 rounded-[3rem] bg-zinc-900/40 backdrop-blur-2xl border-[6px] border-neon-gold/20 shadow-neon-gold max-w-4xl w-full mx-auto overflow-visible">
      {/* Outer Glowing Frame */}
      <div className="absolute -inset-1 border-2 border-neon-gold/10 rounded-[3.2rem] pointer-events-none" />
      <div className="grid grid-cols-5 gap-2 bg-white/5 rounded-2xl overflow-hidden relative border border-white/10 shadow-inner">
        {grid.map((column, colIdx) => (
          <div key={colIdx} className="relative z-0">
            <SlotReel
              symbols={column}
              spinning={isSpinning}
              delay={colIdx * 0.15}
            />
            {/* Symbol Pulsing Highlight */}
            {!isSpinning && winningSymbols.some(ws => ws.col === colIdx) && (
              <div className="absolute inset-0 pointer-events-none z-10">
                {winningSymbols
                  .filter(ws => ws.col === colIdx)
                  .map((ws, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute w-full h-[120px] border-4 border-neon-pink shadow-neon-pink rounded-xl bg-neon-pink/5"
                      style={{ top: `${ws.row * 120}px` }}
                    />
                  ))}
              </div>
            )}
          </div>
        ))}
        {/* Win Payline SVG Overlay */}
        {!isSpinning && winningLines.length > 0 && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible">
            {winningLines.map((lineIdx, idx) => (
              <motion.path
                key={lineIdx}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.5 + (idx * 0.3), duration: 0.8 }}
                d={getLinePath(lineIdx)}
                fill="none"
                stroke={lineIdx % 2 === 0 ? '#FF007F' : '#00F3FF'}
                strokeWidth="6"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(255,0,127,0.8)]"
              />
            ))}
          </svg>
        )}
      </div>
      {/* Side Payline Markers */}
      <div className="absolute -left-8 top-1/2 -translate-y-1/2 flex flex-col gap-24 text-[10px] text-neon-cyan font-black opacity-40">
        <span className={winningLines.includes(1) ? "text-neon-pink opacity-100 scale-125" : ""}>L2</span>
        <span className={winningLines.includes(0) ? "text-neon-pink opacity-100 scale-125" : ""}>L1</span>
        <span className={winningLines.includes(2) ? "text-neon-pink opacity-100 scale-125" : ""}>L3</span>
      </div>
      <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-24 text-[10px] text-neon-cyan font-black opacity-40">
        <span className={winningLines.includes(1) ? "text-neon-pink opacity-100 scale-125" : ""}>L2</span>
        <span className={winningLines.includes(0) ? "text-neon-pink opacity-100 scale-125" : ""}>L1</span>
        <span className={winningLines.includes(2) ? "text-neon-pink opacity-100 scale-125" : ""}>L3</span>
      </div>
    </div>
  );
}