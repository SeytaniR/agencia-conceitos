/* ==========================================================================
   Logos das 3 marcas (PNGs otimizados enviados pelo usuário) + favicon dinâmico
   ========================================================================== */

const LOGO_FILES = {
  fachada: "./assets/logo-fachada.png",
  lume: "./assets/logo-lume.png",
  virada: "./assets/logo-virada.png",
};

export function getLogoSvg(brandKey) {
  const src = LOGO_FILES[brandKey] || LOGO_FILES.fachada;
  return `<img class="brand-logo-img" src="${src}" alt="" width="36" height="36" />`;
}

export function updateFavicon(brandKey) {
  const src = LOGO_FILES[brandKey] || LOGO_FILES.fachada;
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.type = "image/png";
  link.href = src;
}
