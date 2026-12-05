import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";
import { initTranslations } from "./translations.js";
import { initProjectAccess, updateProjectLinks } from "./projects.js";

const updateThemeLabel = initTheme();
const updateMenuLabel = initNavigation(() => document.documentElement.lang);
function applyLanguage(language) {
  updateThemeLabel(language);
  updateMenuLabel(language);
  updateProjectLinks(language);
}

applyLanguage(document.documentElement.lang);
initTranslations(applyLanguage);
initProjectAccess();
