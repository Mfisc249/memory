import type { BoardSize, Player, Settings, ThemeId } from "./types";

export const PLAYERS: Player[] = ["blue", "orange"];
export const BOARD_SIZES: BoardSize[] = [16, 24, 36];

export const THEME_LABELS: Record<ThemeId, string> = {
  coding: "Code vibes theme",
  gaming: "Gaming theme",
  projects: "DA Projects theme",
  food: "Foods theme",
};

export const DEFAULT_SETTINGS: Settings = {
  theme: "coding",
  startingPlayer: "blue",
  boardSize: 16,
};

export const FLIP_DELAY = 850;
