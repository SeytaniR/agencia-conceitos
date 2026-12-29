/* ==========================================================================
   Bootstrap principal do Laboratório de Marca (3 conceitos + Comparar)
   ========================================================================== */

import { getTheme, initTheme } from "./theme.js";
import { updateFavicon } from "./logos.js";
import { bindCaseAndPitchActions, renderBrandLanding } from "./brand-view.js";
import { renderCompareView } from "./compare-view.js";

const VALID_VIEWS = new Set(["fachada", "lume", "virada", "comparar"]);

function getInitialView() {
  const hash = location.hash.replace("#", "").trim().toLowerCase();
  return VALID_VIEWS.has(hash) ? hash : "fachada";
}

function initMobileDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.getElementById("mobile-nav-open");
  const closeBtn = document.getElementById("mobile-nav-close");

  const open = () => {
    drawer?.classList.add("is-open");
    drawer?.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };
  const close = () => {
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  openBtn?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  drawer?.querySelector(".mobile-drawer-backdrop")?.addEventListener("click", close);
  drawer?.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", close));
}

async function bootstrap() {
  let activeView = getInitialView();
  let data = null;

  const brandViewEl = document.getElementById("brand-view");
  const compareViewEl = document.getElementById("compare-view");
  const brandHeaderEl = document.getElementById("brand-header");

  function setView(viewKey, updateHash = true) {
    if (!VALID_VIEWS.has(viewKey) || !data) return;
    activeView = viewKey;

    document.querySelectorAll("[data-view-tab]").forEach((tab) => {
      const isCurrent = tab.getAttribute("data-view-tab") === viewKey;
      tab.classList.toggle("is-active", isCurrent);
      tab.setAttribute("aria-selected", String(isCurrent));
    });

    if (viewKey === "comparar") {
      if (brandViewEl) brandViewEl.hidden = true;
      if (brandHeaderEl) brandHeaderEl.hidden = true;
      if (compareViewEl) compareViewEl.hidden = false;
      document.title = "Comparar as 3 Marcas — Laboratório de Branding";
      renderCompareView(data, (brandKey) => setView(brandKey));
    } else {
      document.documentElement.setAttribute("data-brand", viewKey);
      updateFavicon(viewKey);
      if (compareViewEl) compareViewEl.hidden = true;
      if (brandHeaderEl) brandHeaderEl.hidden = false;
      if (brandViewEl) brandViewEl.hidden = false;
      const brand = data.brands[viewKey];
      document.title = `${brand.name} — Conceito ${brand.number} · Redesign Web`;
      renderBrandLanding(brand, data.caseStudy, getTheme(), data.segments);
    }

    if (updateHash) {
      history.replaceState(null, "", `#${viewKey}`);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  initTheme((newTheme) => {
    if (data && activeView !== "comparar") {
      renderBrandLanding(data.brands[activeView], data.caseStudy, newTheme, data.segments);
    }
  });
  initMobileDrawer();

  document.querySelectorAll("[data-view-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.getAttribute("data-view-tab")));
  });

  bindCaseAndPitchActions(
    () => data?.caseStudy,
    () => (activeView !== "comparar" ? data?.brands[activeView] : null)
  );

  try {
    const res = await fetch("./data/brands.json");
    if (!res.ok) throw new Error("Falha ao carregar data/brands.json");
    data = await res.json();
    setView(activeView, false);

    window.addEventListener("hashchange", () => {
      const h = location.hash.replace("#", "").trim().toLowerCase();
      if (VALID_VIEWS.has(h) && h !== activeView) {
        setView(h, false);
      }
    });
  } catch (err) {
    console.error(err);
    document.body.innerHTML = `<main class="container" style="padding:4rem 1rem"><h1>Erro ao carregar conceitos</h1><p>Tente recarregar a página.</p></main>`;
  }
}

bootstrap();
