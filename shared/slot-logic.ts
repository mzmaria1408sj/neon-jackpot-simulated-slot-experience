export type SymbolType = {
  id: string;
  name: string;
  icon: string;
  multiplier: number;
  weight: number;
};
export const SLOT_SYMBOLS: SymbolType[] = [
  { id: 'seven', name: '7', icon: '7️⃣', multiplier: 50, weight: 5 },
  { id: 'diamond', name: 'Diamond', icon: '💎', multiplier: 25, weight: 8 },
  { id: 'bell', name: 'Bell', icon: '🔔', multiplier: 15, weight: 12 },
  { id: 'cherry', name: 'Cherry', icon: '🍒', multiplier: 5, weight: 25 },
  { id: 'lemon', name: 'Lemon', icon: '🍋', multiplier: 3, weight: 25 },
  { id: 'bar', name: 'BAR', icon: '➖', multiplier: 2, weight: 25 },
];
export const PAYLINES = [
  [1, 1, 1, 1, 1], // Middle Row (Line 1)
  [0, 0, 0, 0, 0], // Top Row (Line 2)
  [2, 2, 2, 2, 2], // Bottom Row (Line 3)
  [0, 1, 2, 1, 0], // V-Shape (Line 4)
  [2, 1, 0, 1, 2], // Inverted V (Line 5)
];
export type Grid = SymbolType[][]; // [column][row] - 5 columns, 3 rows
export type WinResult = {
  totalWin: number;
  winningLines: number[];
  winningSymbols: { col: number; row: number }[];
};
/**
 * Generates a 5x3 grid based on symbol weights.
 */
export function generateGrid(): Grid {
  const totalWeight = SLOT_SYMBOLS.reduce((sum, s) => sum + s.weight, 0);
  const grid: Grid = [];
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
  return grid;
}
/**
 * Evaluates a grid for wins across all paylines.
 * Logic: Checks from left to right for matching symbol IDs.
 * A match of 3 or more symbols on an active payline constitutes a win.
 */
export function evaluateWin(grid: Grid, bet: number): WinResult {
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
      // Calculate payout: (Multiplier * Match Ratio * Bet)
      // Match Ratio: 3 = 1x, 4 = 1.33x, 5 = 1.66x of the base multiplier
      const multiplier = firstSymbol.multiplier * (matchCount / 3);
      const payout = Math.floor(multiplier * bet);
      totalWin += payout;
      winningLines.push(lineIdx);
      // Track specific symbols for visual highlighting
      for (let i = 0; i < matchCount; i++) {
        winningSymbols.push({ col: i, row: line[i] });
      }
    }
  });
  return { totalWin, winningLines, winningSymbols };
}