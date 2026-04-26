import { mutation, query, internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { SLOT_SYMBOLS, PAYLINES, SymbolType, WinResult } from "../shared/slot-logic";
export const getOrCreateProfile = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const existing = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
    if (existing) return existing;
    const user = await ctx.db.get(userId);
    const profileId = await ctx.db.insert("profiles", {
      userId,
      username: user?.name || user?.email || "Lucky Player",
      balance: 10000,
      totalSpins: 0,
      biggestWin: 0,
    });
    return await ctx.db.get(profileId);
  },
});
export const getProfile = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
  },
});
export const playSpin = mutation({
  args: { bet: v.number() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
    if (!profile) throw new Error("Profile not found");
    if (profile.balance < args.bet) throw new Error("Insufficient balance");
    // 1. Deduct bet
    const newBalanceAfterBet = profile.balance - args.bet;
    // 2. Generate Grid
    const totalWeight = SLOT_SYMBOLS.reduce((sum, s) => sum + s.weight, 0);
    const grid: SymbolType[][] = [];
    for (let col = 0; col < 5; col++) {
      const column: SymbolType[] = [];
      for (let row = 0; row < 3; row++) {
        const random = Math.random() * totalWeight;
        let currentWeight = 0;
        for (const symbol of SLOT_SYMBOLS) {
          currentWeight += symbol.weight;
          if (random <= currentWeight) {
            column.push(symbol);
            break;
          }
        }
      }
      grid.push(column);
    }
    // 3. Evaluate Win
    let totalWin = 0;
    const winningLines: number[] = [];
    const winningSymbols: { col: number; row: number }[] = [];
    PAYLINES.forEach((line, lineIdx) => {
      const firstSymbol = grid[0][line[0]];
      let matchCount = 1;
      for (let col = 1; col < 5; col++) {
        if (grid[col][line[col]].id === firstSymbol.id) {
          matchCount++;
        } else {
          break;
        }
      }
      if (matchCount >= 3) {
        const payout = Math.floor(firstSymbol.multiplier * (matchCount / 3) * args.bet);
        totalWin += payout;
        winningLines.push(lineIdx);
        for (let i = 0; i < matchCount; i++) {
          winningSymbols.push({ col: i, row: line[i] });
        }
      }
    });
    // 4. Update Profile
    const finalBalance = newBalanceAfterBet + totalWin;
    await ctx.db.patch(profile._id, {
      balance: finalBalance,
      totalSpins: profile.totalSpins + 1,
      biggestWin: Math.max(profile.biggestWin, totalWin),
    });
    return {
      grid,
      result: { totalWin, winningLines, winningSymbols } as WinResult,
      newBalance: finalBalance
    };
  },
});
export const getLeaderboard = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("profiles")
      .withIndex("by_balance")
      .order("desc")
      .take(10);
  },
});
export const refillBalance = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
    if (!profile) throw new Error("Profile not found");
    if (profile.balance > 0) return;
    await ctx.db.patch(profile._id, { balance: 10000 });
  },
});