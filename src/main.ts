import "./styles/main.scss";

import { DEFAULT_SETTINGS, FLIP_DELAY } from "./config";
import { changePlayer, closeOpenCards, createDeck, getOpenCards, hasMatchingPair, isGameComplete, markPairAsMatched } from "./game";
import { gameTemplate, homeTemplate, resultTemplate, settingsTemplate } from "./templates";
import type { BoardSize, GameState, Player, ThemeId } from "./types";

const APP = document.querySelector<HTMLElement>("#app");
const state: GameState = createInitialState();

function createInitialState(): GameState {
  return { view: "home", settings: { ...DEFAULT_SETTINGS }, cards: [], currentPlayer: "blue", scores: { blue: 0, orange: 0 }, locked: false };
}

function render(): void {
  if (!APP) return;
  const views = { home: homeTemplate(), settings: settingsTemplate(state.settings), game: gameTemplate(state), result: resultTemplate(state) };
  APP.innerHTML = views[state.view];
}

function openSettings(): void {
  state.view = "settings";
  render();
}

function startGame(): void {
  readSettings();
  state.cards = createDeck(state.settings.boardSize, state.settings.theme);
  state.currentPlayer = state.settings.startingPlayer;
  state.scores = { blue: 0, orange: 0 };
  state.view = "game";
  render();
}

function readSettings(): void {
  const form = document.querySelector<HTMLFormElement>("#settings-form");
  if (!form) return;
  const values = new FormData(form);
  state.settings.theme = values.get("theme") as ThemeId;
  state.settings.startingPlayer = values.get("player") as Player;
  state.settings.boardSize = Number(values.get("boardSize")) as BoardSize;
}

function flipCard(cardId: number): void {
  const card = state.cards.find((item) => item.id === cardId);
  if (!card || card.isFlipped || card.isMatched || state.locked) return;
  card.isFlipped = true;
  render();
  if (getOpenCards(state.cards).length === 2) resolveTurn();
}

function resolveTurn(): void {
  state.locked = true;
  window.setTimeout(completeTurn, FLIP_DELAY);
}

function completeTurn(): void {
  if (hasMatchingPair(state.cards)) scoreMatch();
  else closeMismatch();
  state.locked = false;
  state.view = isGameComplete(state.cards) ? "result" : "game";
  render();
}

function scoreMatch(): void {
  markPairAsMatched(state.cards);
  state.scores[state.currentPlayer] += 1;
}

function closeMismatch(): void {
  closeOpenCards(state.cards);
  state.currentPlayer = changePlayer(state.currentPlayer);
}

function returnHome(): void {
  state.view = "home";
  state.cards = [];
  render();
}

function handleClick(event: MouseEvent): void {
  const target = event.target as HTMLElement;
  const action = target.closest<HTMLElement>("[data-action]")?.dataset.action;
  const cardId = target.closest<HTMLElement>("[data-card-id]")?.dataset.cardId;
  if (cardId) flipCard(Number(cardId));
  if (action) handleAction(action);
}

function handleAction(action: string): void {
  if (action === "open-settings") openSettings();
  if (action === "start-game") startGame();
  if (action === "restart-game") startGame();
  if (action === "exit-game" || action === "back-home") returnHome();
}

APP?.addEventListener("click", handleClick);
render();
