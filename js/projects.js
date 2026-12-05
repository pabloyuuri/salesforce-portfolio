import { projectLinks } from "./config.js";

export function initProjectAccess() {
  const link = document.querySelector("[data-project-access]");
  if (!link) return;

  const label = link.querySelector('[data-i18n="openProject"]');
  const openingLabel = link.querySelector('[data-i18n="openingProject"]');

  function setOpening(opening) {
    link.toggleAttribute("data-opening", opening);
    label.hidden = opening;
    openingLabel.hidden = !opening;
  }

  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    setOpening(true);
  });
  window.addEventListener("pageshow", () => setOpening(false));
}

export function updateProjectLinks(language) {
  const page = document.querySelector("[data-page]")?.dataset.page;
  const links = projectLinks[page];
  if (!links) return;

  const labels = language === "pt-BR"
    ? { source: "Ver código-fonte", demo: "Abrir demonstração" }
    : { source: "View source code", demo: "Open demo" };

  for (const panel of document.querySelectorAll("[data-project-link]")) {
    const slot = panel.dataset.projectLink;
    const isSource = slot === "source";
    const destination = isSource ? links.source : links.apps[Number(slot)];
    if (typeof destination !== "string" || !destination.startsWith("https://")) continue;
    const link = panel.querySelector("a") ?? document.createElement("a");
    link.className = "button";
    link.href = destination;
    link.textContent = isSource ? labels.source : labels.demo;
    if (!link.isConnected) panel.append(link);
  }
}
