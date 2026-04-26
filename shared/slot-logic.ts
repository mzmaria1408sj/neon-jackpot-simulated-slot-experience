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
  [1, 1, 1, 1, 1], // Middle Row
  [0, 0, 0, 0, 0], // Top Row
  [2, 2, 2, 2, 2], // Bottom Row
  [0, 1, 2, 1, 0], // V-Shape
  [2, 1, 0, 1, 2], // Inverted V
];
export type Grid = SymbolType[][]; // [column][row] - 5 columns, 3 rows
export type WinResult = {
  totalWin: number;
  winningLines: number[];
  winningSymbols: { col: number; row: number }[];
};