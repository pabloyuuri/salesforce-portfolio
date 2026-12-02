export function initNavigation(language) {
  const menu = document.querySelector("#menu");
  const nav = document.querySelector("#site-nav");
  const links = [...nav.querySelectorAll("a")];
  const mobile = matchMedia("(max-width: 66rem)");
  const labels = {
    en: ["Open navigation", "Close navigation"],
    "pt-BR": ["Abrir navegação", "Fechar navegação"]
  };

  function updateLabel(currentLanguage) {
    menu.setAttribute("aria-label", labels[currentLanguage][Number(nav.hasAttribute("data-open"))]);
  }

  function setOpen(open) {
    nav.toggleAttribute("data-open", open);
    menu.setAttribute("aria-expanded", String(open));
    updateLabel(language());
  }

  menu.hidden = false;
  menu.addEventListener("click", () => setOpen(!nav.hasAttribute("data-open")));
  nav.addEventListener("click", (event) => {
    if (mobile.matches && event.target.closest("a")) {
      setOpen(false);
      const anchor = event.target.closest("a");
      if (anchor.getAttribute("href").startsWith("#")) {
        document.getElementById(anchor.hash.slice(1)).focus({ preventScroll: true });
      }
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.hasAttribute("data-open")) {
      setOpen(false);
      menu.focus();
    }
  });
  mobile.addEventListener("change", () => setOpen(false));
  document.documentElement.dataset.enhanced = "";

  if (!document.querySelector("[data-page]")) {
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));

    function updateCurrent() {
      const offset = document.querySelector(".site-header").offsetHeight + 30;
      const bottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = bottom ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= offset);
      links.forEach((link, index) => {
        if (sections[index] === (current ?? sections[0])) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    addEventListener("scroll", updateCurrent, { passive: true });
    addEventListener("resize", updateCurrent);
    updateCurrent();
  }

  return updateLabel;
}
