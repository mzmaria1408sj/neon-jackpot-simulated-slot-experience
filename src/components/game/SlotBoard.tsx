import React from 'react';
import { SlotReel } from './SlotReel';
import { Grid, SymbolType } from '@/lib/slot-engine';
import { cn } from '@/lib/utils';
interface SlotBoardProps {
  grid: Grid;
  isSpinning: boolean;
  winningSymbols: { col: number; row: number }[];
}
export function SlotBoard({ grid, isSpinning, winningSymbols }: SlotBoardProps) {
  return (
    <div className="relative p-4 rounded-4xl bg-black/40 backdrop-blur-xl border-4 border-neon-gold/30 shadow-neon-gold max-w-4xl w-full mx-auto overflow-hidden">
      {/* Decorative Gold Frame */}
      <div className="absolute inset-0 border-2 border-neon-gold/10 rounded-3xl pointer-events-none m-1" />
      <div className="grid grid-cols-5 gap-1 bg-white/5 rounded-2xl overflow-hidden relative">
        {grid.map((column, colIdx) => (
          <div key={colIdx} className="relative">
            <SlotReel 
              symbols={column} 
              spinning={isSpinning} 
              delay={colIdx * 0.2} 
            />
            {/* Winning Symbol Highlight */}
            {!isSpinning && winningSymbols.some(ws => ws.col === colIdx) && (
              <div className="absolute inset-0 pointer-events-none">
                {winningSymbols
                  .filter(ws => ws.col === colIdx)
                  .map((ws, i) => (
                    <div 
                      key={i} 
                      className="absolute w-full h-[120px] border-4 border-neon-pink shadow-neon-pink rounded-lg animate-pulse-glow"
                      style={{ top: `${ws.row * 120}px` }}
                    />
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Payline Indicators (Left/Right) */}
      <div className="absolute left-1 top-1/2 -translate-y-1/2 flex flex-col gap-24 text-[10px] text-neon-cyan font-bold opacity-50">
        <span>LINE 2</span>
        <span>LINE 1</span>
        <span>LINE 3</span>
      </div>
    </div>
  );
}