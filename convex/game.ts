import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { generateGrid, evaluateWin, WinResult } from "../shared/slot-logic";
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
    // 1. Deduct bet securely
    const balanceAfterBet = profile.balance - args.bet;
    // 2. Generate Grid using shared deterministic logic
    const grid = generateGrid();
    // 3. Evaluate Win using shared logic
    const result = evaluateWin(grid, args.bet);
    // 4. Update Profile with new balance and stats
    const finalBalance = balanceAfterBet + result.totalWin;
    await ctx.db.patch(profile._id, {
      balance: finalBalance,
      totalSpins: profile.totalSpins + 1,
      biggestWin: Math.max(profile.biggestWin, result.totalWin),
    });
    return {
      grid,
      result: result as WinResult,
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