export type Player = "blue" | "orange";
export type ThemeId = "coding" | "gaming" | "projects" | "food";
export type BoardSize = 16 | 24 | 36;
export type View = "home" | "settings" | "game" | "result";

export interface Settings {
  theme: ThemeId;
  startingPlayer: Player;
  boardSize: BoardSize;
}

export interface MemoryCard {
  id: number;
  pairId: number;
  image: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  view: View;
  settings: Settings;
  cards: MemoryCard[];
  currentPlayer: Player;
  scores: Record<Player, number>;
  locked: boolean;
}
