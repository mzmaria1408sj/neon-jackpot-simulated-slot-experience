import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster, toast } from '@/components/ui/sonner';
import { SlotBoard } from '@/components/game/SlotBoard';
import { GameControls } from '@/components/game/GameControls';
import { generateGrid, evaluateWin, Grid, WinResult, SymbolType } from '@/lib/slot-engine';
import { Sparkles, Info } from 'lucide-react';
export function HomePage() {
  const [balance, setBalance] = useState(10000);
  const [bet, setBet] = useState(100);
  const [grid, setGrid] = useState<Grid>(generateGrid());
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastWinResult, setLastWinResult] = useState<WinResult | null>(null);
  const handleSpin = useCallback(() => {
    if (balance < bet) {
      toast.error("Insufficient balance!");
      return;
    }
    // Reset previous win state
    setLastWinResult(null);
    setIsSpinning(true);
    setBalance(prev => prev - bet);
    // Simulate network delay / animation time
    setTimeout(() => {
      const newGrid = generateGrid();
      const result = evaluateWin(newGrid, bet);
      setGrid(newGrid);
      setIsSpinning(false);
      setLastWinResult(result);
      if (result.totalWin > 0) {
        setBalance(prev => prev + result.totalWin);
        if (result.totalWin >= bet * 10) {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF007F', '#FFD700', '#00F3FF']
          });
          toast.success(`MEGA WIN: $${result.totalWin.toLocaleString()}!`, {
            description: "You hit a massive multiplier!",
            duration: 5000,
          });
        } else {
          toast(`Winner! You won $${result.totalWin.toLocaleString()}`, {
            style: { border: '1px solid #FFD700' }
          });
        }
      }
    }, 1500);
  }, [balance, bet]);
  const handleRefill = () => {
    setBalance(10000);
    toast.success("Balance refilled! Good luck.");
  };
  return (
    <div className="min-h-screen bg-[#0f0c29] text-white flex flex-col overflow-x-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#3b0a45,transparent)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="py-8 md:py-10 lg:py-12 flex flex-col items-center">
          {/* Header */}
          <header className="w-full flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-neon-pink shadow-neon-pink">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic">
                Neon <span className="text-neon-pink">Jackpot</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              {balance <= 0 && !isSpinning && (
                <button 
                  onClick={handleRefill}
                  className="px-4 py-2 bg-neon-gold text-black font-bold rounded-lg animate-pulse"
                >
                  REFILL COINS
                </button>
              )}
              <ThemeToggle className="static" />
            </div>
          </header>
          {/* Main Slot Area */}
          <main className="w-full flex flex-col items-center justify-center space-y-8 animate-fade-in">
            <SlotBoard 
              grid={grid} 
              isSpinning={isSpinning} 
              winningSymbols={lastWinResult?.winningSymbols ?? []}
            />
            <GameControls 
              balance={balance} 
              bet={bet} 
              onBetChange={setBet} 
              onSpin={handleSpin} 
              isSpinning={isSpinning} 
              lastWin={lastWinResult?.totalWin ?? 0}
            />
          </main>
          {/* Footer / Disclaimer */}
          <footer className="mt-16 w-full max-w-2xl text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-muted-foreground bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
              <Info className="h-4 w-4" />
              <p className="text-xs sm:text-sm font-medium">
                Disclaimer: This is a simulated slot machine for entertainment purposes only. 
                <span className="block sm:inline font-bold text-neon-gold ml-1">No real money gambling is involved.</span>
              </p>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
              Built with precision at Andromo &bull; Play Responsibly
            </p>
          </footer>
        </div>
      </div>
      <Toaster richColors position="top-center" />
    </div>
  );
}