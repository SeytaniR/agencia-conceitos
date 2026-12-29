/* ==========================================================================
   Controle Claro/Escuro persistido em localStorage
   ========================================================================== */

const STORAGE_KEY = "agency_lab_theme";

export function getTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function syncThemeUi(theme) {
  const isDark = theme === "dark";
  document.querySelectorAll("[data-theme-label]").forEach((el) => {
    el.textContent = isDark ? "Claro" : "Escuro";
  });
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("title", isDark ? "Mudar para modo claro" : "Mudar para modo escuro");
  });
}

export function setTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);
  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // ignora
  }
  syncThemeUi(normalized);
}

export function initTheme(onChange) {
  syncThemeUi(getTheme());
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      setTheme(next);
      if (typeof onChange === "function") onChange(next);
    });
  });
}
