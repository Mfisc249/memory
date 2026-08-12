import { BOARD_SIZES, PLAYERS, THEME_LABELS } from "./config";
import type { GameState, MemoryCard, Player, Settings, ThemeId } from "./types";

export function homeTemplate(): string {
  return `<section class="home" aria-labelledby="home-title">
    <div class="home__content"><p>It’s play time.</p><h1 id="home-title">Ready to play?</h1>
    <button class="primary-button" data-action="open-settings"><span aria-hidden="true">🎮</span> Play <span aria-hidden="true">→</span></button></div>
    <span class="controller" aria-hidden="true">🎮</span>
  </section>`;
}

function themeOptions(settings: Settings): string {
  return (Object.keys(THEME_LABELS) as ThemeId[])
    .map((theme) => option("theme", theme, THEME_LABELS[theme], settings.theme === theme))
    .join("");
}

function playerOptions(settings: Settings): string {
  return PLAYERS.map((player) => option("player", player, capitalize(player), settings.startingPlayer === player)).join("");
}

function sizeOptions(settings: Settings): string {
  return BOARD_SIZES.map((size) => option("boardSize", size, `${size} cards`, settings.boardSize === size)).join("");
}

function option(name: string, value: string | number, label: string, checked: boolean): string {
  return `<label><input type="radio" name="${name}" value="${value}" ${checked ? "checked" : ""}> <span>${label}</span></label>`;
}

export function settingsTemplate(settings: Settings): string {
  return `<section class="settings" aria-labelledby="settings-title"><div class="settings__panel">
    <h1 id="settings-title">Settings</h1>
    <form id="settings-form"><fieldset><legend>🎨 Game themes</legend>${themeOptions(settings)}</fieldset>
    <fieldset><legend>♟ Choose player</legend>${playerOptions(settings)}</fieldset>
    <fieldset><legend>🃏 Board size</legend>${sizeOptions(settings)}</fieldset></form></div>
    <aside class="settings__preview"><div class="preview-cards"><span></span><span></span></div>
    <nav aria-label="Setup progress"><ol><li>Game theme</li><li>Player</li><li>Board size</li></ol>
    <button class="primary-button" data-action="start-game">▣ Start</button></nav></aside></section>`;
}

function cardTemplate(card: MemoryCard): string {
  const state = card.isFlipped || card.isMatched ? " is-flipped" : "";
  return `<button class="memory-card${state}" data-card-id="${card.id}" aria-label="Memory card">
    <span class="memory-card__inner"><span class="memory-card__back" aria-hidden="true">&lt;/&gt;</span>
    <span class="memory-card__front"><img src="${card.image}" alt=""></span></span></button>`;
}

export function gameTemplate(state: GameState): string {
  const columns = state.settings.boardSize === 24 ? 6 : state.settings.boardSize === 36 ? 6 : 4;
  return `<section class="game theme-${state.settings.theme}" aria-label="Memory game"><header class="scorebar">
    <p><strong class="blue">Blue ${state.scores.blue}</strong><strong class="orange">Orange ${state.scores.orange}</strong></p>
    <p>Current player: <strong class="${state.currentPlayer}">${capitalize(state.currentPlayer)}</strong></p>
    <button class="exit-button" data-action="exit-game">⇥ Exit game</button></header>
    <div class="board" style="--columns:${columns}">${state.cards.map(cardTemplate).join("")}</div></section>`;
}

function winner(scores: Record<Player, number>): Player | null {
  if (scores.blue === scores.orange) return null;
  return scores.blue > scores.orange ? "blue" : "orange";
}

export function resultTemplate(state: GameState): string {
  const winningPlayer = winner(state.scores);
  const title = winningPlayer ? `${capitalize(winningPlayer)} player` : "Draw";
  return `<section class="result"><div class="confetti" aria-hidden="true">◆ ● ◆ ● ◆ ● ◆</div>
    <p class="result__eyebrow">Game over</p><p>${winningPlayer ? "The winner is" : "It’s a"}</p><h1 class="${winningPlayer ?? "draw"}">${title}</h1>
    <span class="result__pawn ${winningPlayer ?? "draw"}" aria-hidden="true">♟</span>
    <p class="result__score">Blue ${state.scores.blue} : ${state.scores.orange} Orange</p>
    <div class="result__actions"><button class="primary-button" data-action="restart-game">New round</button>
    <button class="exit-button" data-action="back-home">Back to start</button></div></section>`;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
