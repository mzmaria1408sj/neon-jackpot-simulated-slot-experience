import React from 'react';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
interface GameControlsProps {
  balance: number;
  bet: number;
  onBetChange: (newBet: number) => void;
  onSpin: () => void;
  isSpinning: boolean;
  lastWin: number;
}
export function GameControls({ 
  balance, 
  bet, 
  onBetChange, 
  onSpin, 
  isSpinning, 
  lastWin 
}: GameControlsProps) {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 p-6 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-2xl backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Balance Display */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Balance</span>
          <div className="text-3xl font-black text-neon-cyan tabular-nums drop-shadow-[0_0_8px_rgba(0,243,255,0.4)]">
            ${balance.toLocaleString()}
          </div>
        </div>
        {/* Spin Center */}
        <div className="flex flex-col items-center space-y-4">
          {lastWin > 0 && !isSpinning && (
            <div className="animate-bounce text-xl font-bold text-neon-pink">
              WIN: ${lastWin.toLocaleString()}!
            </div>
          )}
          <Button
            onClick={onSpin}
            disabled={isSpinning || balance < bet}
            className={cn(
              "h-20 w-48 rounded-full text-2xl font-black uppercase tracking-tighter transition-all duration-300",
              "bg-gradient-to-r from-neon-pink to-neon-purple shadow-neon-pink hover:scale-105 active:scale-95 disabled:opacity-50",
              isSpinning && "animate-pulse"
            )}
          >
            {isSpinning ? "Spinning..." : "Spin"}
          </Button>
        </div>
        {/* Bet Controls */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Bet</span>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onBetChange(Math.max(10, bet - 10))}
              disabled={isSpinning}
              className="rounded-full border-white/20 hover:bg-white/10"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="text-2xl font-bold text-neon-gold tabular-nums w-16 text-center">
              ${bet}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onBetChange(bet + 10)}
              disabled={isSpinning || balance < bet + 10}
              className="rounded-full border-white/20 hover:bg-white/10"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onBetChange(balance > 1000 ? 1000 : balance)}
            disabled={isSpinning}
            className="text-[10px] text-muted-foreground hover:text-white uppercase tracking-widest"
          >
            Max Bet
          </Button>
        </div>
      </div>
    </div>
  );
}