import React from 'react';
import { useQuery } from 'convex/react';
import { api } from "@convex/_generated/api";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Trophy, Medal, Star, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
export function LeaderboardPage() {
  const leaderboard = useQuery(api.game.getLeaderboard);
  const myProfile = useQuery(api.game.getProfile);
  return (
    <div className="min-h-screen bg-[#0f0c29] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#3b0a45,transparent)] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-12 md:py-16">
          <header className="flex flex-col items-center mb-12">
            <Button asChild variant="ghost" className="self-start mb-8 text-white/60 hover:text-white">
              <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Return to Arena</Link>
            </Button>
            <div className="p-4 rounded-3xl bg-neon-gold/20 border border-neon-gold/40 mb-6 shadow-neon-gold">
              <Trophy className="h-12 w-12 text-neon-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-center">
              Global <span className="text-neon-gold">Hall of Fame</span>
            </h1>
            <p className="text-muted-foreground mt-4 text-center max-w-md">
              The wealthiest players in the neon underworld. Can you climb to the top?
            </p>
          </header>
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="w-[80px] text-neon-cyan font-black uppercase">Rank</TableHead>
                  <TableHead className="text-white font-bold uppercase">Player</TableHead>
                  <TableHead className="text-right text-neon-pink font-black uppercase">Balance</TableHead>
                  <TableHead className="text-right text-white/40 uppercase text-xs hidden sm:table-cell">Best Win</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!leaderboard ? (
                   Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i} className="border-white/5 animate-pulse">
                      <TableCell><div className="h-4 w-8 bg-white/10 rounded" /></TableCell>
                      <TableCell><div className="h-4 w-32 bg-white/10 rounded" /></TableCell>
                      <TableCell className="text-right"><div className="h-4 w-20 bg-white/10 rounded ml-auto" /></TableCell>
                      <TableCell className="text-right hidden sm:table-cell"><div className="h-4 w-16 bg-white/10 rounded ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : (
                  leaderboard.map((profile, index) => {
                    const isTop3 = index < 3;
                    const rankColors = [
                      "text-neon-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]",
                      "text-neon-cyan drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]",
                      "text-neon-pink drop-shadow-[0_0_8px_rgba(255,0,127,0.5)]"
                    ];
                    return (
                      <TableRow 
                        key={profile._id} 
                        className={`border-white/5 transition-colors ${profile.userId === myProfile?.userId ? 'bg-neon-cyan/5 border-l-4 border-l-neon-cyan' : 'hover:bg-white/5'}`}
                      >
                        <TableCell className="font-black text-lg">
                          {index === 0 ? <Medal className={`h-6 w-6 ${rankColors[0]}`} /> :
                           index === 1 ? <Medal className={`h-6 w-6 ${rankColors[1]}`} /> :
                           index === 2 ? <Medal className={`h-6 w-6 ${rankColors[2]}`} /> :
                           <span className="text-white/40 ml-1">#{index + 1}</span>}
                        </TableCell>
                        <TableCell className="font-bold flex items-center gap-2">
                          {profile.username}
                          {profile.userId === myProfile?.userId && (
                            <span className="text-[10px] bg-neon-cyan/20 text-neon-cyan px-2 py-0.5 rounded-full uppercase tracking-tighter">You</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right font-black text-neon-cyan">
                          ${profile.balance.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right text-white/40 font-mono text-sm hidden sm:table-cell">
                          ${profile.biggestWin.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
          <div className="mt-12 flex justify-center">
            <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
              <Star className="h-5 w-5 text-neon-gold" />
              <div className="flex flex-col">
                <span className="text-[10px] text-white/40 uppercase font-black tracking-widest">Your Current Status</span>
                <span className="font-bold text-neon-gold">
                  {myProfile ? `$${myProfile.balance.toLocaleString()} (Rank Unknown)` : "Please sign in to track progress"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}