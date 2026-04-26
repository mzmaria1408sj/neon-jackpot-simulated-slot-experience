import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { useQuery, useMutation } from 'convex/react';
import { Authenticated, Unauthenticated } from "@convex-dev/auth/react";
import { api } from "@convex/_generated/api";
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster, toast } from '@/components/ui/sonner';
import { SlotBoard } from '@/components/game/SlotBoard';
import { GameControls } from '@/components/game/GameControls';
import { PaytableModal } from '@/components/game/PaytableModal';
import { SignInForm } from '@/components/SignInForm';
import { Grid, WinResult, SLOT_SYMBOLS } from '../../shared/slot-logic';
import { Sparkles, Info, Trophy, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
function GameArena() {
  const profile = useQuery(api.game.getProfile);
  const playSpin = useMutation(api.game.playSpin);
  const refill = useMutation(api.game.refillBalance);
  const ensureProfile = useMutation(api.game.getOrCreateProfile);
  const [bet, setBet] = useState(100);
  const [grid, setGrid] = useState<Grid | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastWinResult, setLastWinResult] = useState<WinResult | null>(null);
  useEffect(() => {
    ensureProfile();
  }, [ensureProfile]);
  // Initial random grid
  useEffect(() => {
    if (!grid) {
      const initial: Grid = Array.from({ length: 5 }, () =>
        Array.from({ length: 3 }, () => SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)])
      );
      setGrid(initial);
    }
  }, [grid]);
  const handleSpin = useCallback(async () => {
    if (!profile || profile.balance < bet) {
      toast.error("Insufficient balance!");
      return;
    }
    setLastWinResult(null);
    setIsSpinning(true);
    try {
      const response = await playSpin({ bet });
      // We wait for the animation to "finish" locally before showing the result
      setTimeout(() => {
        setGrid(response.grid as Grid);
        setIsSpinning(false);
        setLastWinResult(response.result);
        if (response.result.totalWin > 0) {
          if (response.result.totalWin >= bet * 10) {
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#FF007F', '#FFD700', '#00F3FF']
            });
            toast.success(`MEGA WIN: ${response.result.totalWin.toLocaleString()}!`);
          } else {
            toast(`Winner! You won ${response.result.totalWin.toLocaleString()}`);
          }
        }
      }, 1500);
    } catch (error) {
      setIsSpinning(false);
      toast.error("Spin failed. Please try again.");
    }
  }, [profile, bet, playSpin]);
  if (!profile || !grid) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="h-12 w-12 border-4 border-neon-pink border-t-transparent rounded-full animate-spin" />
        <p className="text-neon-cyan animate-pulse font-mono uppercase tracking-widest">Initializing Systems...</p>
      </div>
    );
  }
  return (
    <main className="w-full flex flex-col items-center justify-center space-y-8 animate-fade-in">
      <SlotBoard
        grid={grid}
        isSpinning={isSpinning}
        winningSymbols={lastWinResult?.winningSymbols ?? []}
      />
      <GameControls
        balance={profile.balance}
        bet={bet}
        onBetChange={setBet}
        onSpin={handleSpin}
        isSpinning={isSpinning}
        lastWin={lastWinResult?.totalWin ?? 0}
      />
    </main>
  );
}
export function HomePage() {
  const profile = useQuery(api.game.getProfile);
  const refill = useMutation(api.game.refillBalance);
  return (
    <div className="min-h-screen bg-[#0f0c29] text-white flex flex-col overflow-x-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#3b0a45,transparent)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="py-8 md:py-10 lg:py-12 flex flex-col items-center">
          <header className="w-full flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-neon-pink shadow-neon-pink">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic">
                Neon <span className="text-neon-pink">Jackpot</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <PaytableModal />
              <Button asChild variant="ghost" size="icon" className="text-neon-cyan hover:bg-neon-cyan/10">
                <Link to="/leaderboard"><Trophy className="h-5 w-5" /></Link>
              </Button>
              {profile && profile.balance <= 0 && (
                <Button 
                  onClick={() => refill()} 
                  className="bg-neon-gold text-black hover:bg-neon-gold/80 font-bold"
                >
                  REFILL
                </Button>
              )}
              <ThemeToggle className="static" />
            </div>
          </header>
          <Authenticated>
            <GameArena />
          </Authenticated>
          <Unauthenticated>
            <div className="max-w-md w-full mt-10 p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-neon-pink/30 shadow-neon-pink flex flex-col items-center text-center">
              <h2 className="text-3xl font-black mb-2 uppercase tracking-tight">Access Denied</h2>
              <p className="text-muted-foreground mb-8 text-sm">Please sign in to save your progress and compete on the global leaderboard.</p>
              <SignInForm />
            </div>
          </Unauthenticated>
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