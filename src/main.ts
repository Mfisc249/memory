import "./styles/main.scss";

const APP = document.querySelector<HTMLElement>("#app");

function renderApp(): void {
  if (!APP) return;
  APP.innerHTML = `<h1>Memory</h1>`;
}

renderApp();
