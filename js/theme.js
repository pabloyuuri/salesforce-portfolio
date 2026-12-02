export function initTheme() {
  const root = document.documentElement;
  const control = document.querySelector("#theme");
  const labels = {
    en: { dark: "Switch to light theme", light: "Switch to dark theme" },
    "pt-BR": { dark: "Mudar para o tema claro", light: "Mudar para o tema escuro" }
  };

  function updateLabel(language) {
    control.setAttribute("aria-label", labels[language][root.dataset.theme]);
  }

  control.hidden = false;
  control.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    updateLabel(root.lang);
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {}
  });

  return updateLabel;
}
