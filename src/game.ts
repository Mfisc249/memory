import type { BoardSize, MemoryCard, Player, ThemeId } from "./types";

function shuffle<T>(items: T[]): T[] {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [items[index], items[target]] = [items[target], items[index]];
  }
  return items;
}

function cardImage(theme: ThemeId, pairId: number): string {
  const number = String(pairId + 1).padStart(2, "0");
  return `./assets/themes/${theme}/card-${number}.svg`;
}

export function createDeck(size: BoardSize, theme: ThemeId): MemoryCard[] {
  const pairCount = size / 2;
  const pairs = Array.from({ length: pairCount }, (_, pairId) => pairId);
  const cards = [...pairs, ...pairs].map((pairId, id) => createCard(id, pairId, theme));
  return shuffle(cards);
}

function createCard(id: number, pairId: number, theme: ThemeId): MemoryCard {
  return { id, pairId, image: cardImage(theme, pairId), isFlipped: false, isMatched: false };
}

export function getOpenCards(cards: MemoryCard[]): MemoryCard[] {
  return cards.filter((card) => card.isFlipped && !card.isMatched);
}

export function hasMatchingPair(cards: MemoryCard[]): boolean {
  const [first, second] = getOpenCards(cards);
  return Boolean(first && second && first.pairId === second.pairId);
}

export function markPairAsMatched(cards: MemoryCard[]): void {
  getOpenCards(cards).forEach((card) => { card.isMatched = true; });
}

export function closeOpenCards(cards: MemoryCard[]): void {
  getOpenCards(cards).forEach((card) => { card.isFlipped = false; });
}

export function changePlayer(player: Player): Player {
  return player === "blue" ? "orange" : "blue";
}

export function isGameComplete(cards: MemoryCard[]): boolean {
  return cards.length > 0 && cards.every((card) => card.isMatched);
}
