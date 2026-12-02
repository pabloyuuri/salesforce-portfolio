export function initTranslations(updateLabels) {
  const root = document.documentElement;
  const control = document.querySelector("#language");
  const page = document.querySelector("[data-page]")?.dataset.page ?? "home";
  const translations = [...document.querySelectorAll("[data-i18n], [data-i18n-aria-label], [data-i18n-content]")].map((element) => {
    const { i18n, i18nAriaLabel, i18nContent } = element.dataset;
    const attribute = i18nAriaLabel ? "aria-label" : i18nContent ? "content" : null;
    return { element, key: i18n ?? i18nAriaLabel ?? i18nContent, attribute, original: attribute ? element.getAttribute(attribute) : element.textContent };
  });
  const defaultTitle = document.title;
  let english;

  async function selectLanguage(language) {
    control.disabled = true;
    try {
      if (language === "en" && !english) {
        const response = await fetch(new URL(`../locales/${page}.en.json`, import.meta.url));
        if (!response.ok) throw new Error("translation-unavailable");
        english = await response.json();
      }
      const dictionary = language === "en" ? english : {};
      for (const { element, key, attribute, original } of translations) {
        const value = dictionary[key] ?? original;
        if (attribute) element.setAttribute(attribute, value);
        else element.textContent = value;
      }
      document.title = dictionary.pageTitle ?? defaultTitle;
      root.lang = language;
      updateLabels(language);
      return true;
    } catch {
      return false;
    } finally {
      control.value = root.lang;
      control.disabled = false;
    }
  }

  control.hidden = false;
  control.addEventListener("change", async () => {
    if (await selectLanguage(control.value)) {
      try {
        localStorage.setItem("portfolio-language", root.lang);
      } catch {}
    }
  });
  try {
    if (localStorage.getItem("portfolio-language") === "en") selectLanguage("en");
  } catch {}
}
