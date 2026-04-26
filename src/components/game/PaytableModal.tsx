import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import { SLOT_SYMBOLS, PAYLINES } from '../../../shared/slot-logic';
export function PaytableModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10">
          <Info className="mr-2 h-4 w-4" />
          Paytable
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-zinc-950 border-neon-gold/30 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-neon-gold uppercase italic tracking-wider">
            Winning Combinations
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6">
          {SLOT_SYMBOLS.map((s) => (
            <div key={s.id} className="flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-4xl mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{s.icon}</span>
              <span className="text-xs font-bold text-muted-foreground uppercase mb-1">{s.name}</span>
              <span className="text-lg font-black text-neon-pink">x{s.multiplier}</span>
              <span className="text-[10px] text-white/40 uppercase">3+ Match</span>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <h3 className="text-xs font-black text-neon-cyan uppercase tracking-widest border-b border-neon-cyan/20 pb-2">Active Paylines</h3>
          <div className="grid grid-cols-5 gap-2">
            {PAYLINES.map((line, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="grid grid-cols-5 grid-rows-3 gap-[1px] w-full aspect-[5/3] bg-white/10 p-[1px] rounded-[2px]">
                  {Array.from({ length: 15 }).map((_, idx) => {
                    const col = idx % 5;
                    const row = Math.floor(idx / 5);
                    const isActive = line[col] === row;
                    return (
                      <div 
                        key={idx} 
                        className={`rounded-[1px] ${isActive ? 'bg-neon-pink shadow-[0_0_4px_#FF007F]' : 'bg-black/40'}`} 
                      />
                    );
                  })}
                </div>
                <span className="text-[8px] font-bold text-white/50">LINE {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}