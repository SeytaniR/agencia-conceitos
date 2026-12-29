/* ==========================================================================
   Logos vetoriais SVG autorais (Fachada Digital, Lume Studio, Virada Digital)
   Adaptam-se automaticamente a temas claro e escuro via currentColor/accent.
   ========================================================================== */

export function getLogoSvg(brandKey, accentOverride = null) {
  const accent = accentOverride || "var(--accent)";
  switch (brandKey) {
    case "fachada":
      return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="6" width="32" height="28" rx="5" stroke="currentColor" stroke-width="2.6"/>
        <path d="M4 14h32" stroke="currentColor" stroke-width="2.4"/>
        <path d="M12 14v20" stroke="currentColor" stroke-width="2.2" stroke-opacity="0.45"/>
        <path d="M19 21h11v7H19z" fill="${accent}"/>
        <circle cx="9.5" cy="10" r="1.6" fill="${accent}"/>
      </svg>`;
    case "lume":
      return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="20" cy="20" r="15" stroke="currentColor" stroke-width="2.4"/>
        <path d="M20 5a15 15 0 0 1 0 30V5z" fill="${accent}"/>
        <path d="M20 5v30" stroke="currentColor" stroke-width="1.8"/>
      </svg>`;
    case "virada":
    default:
      return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M7 12h15l5 8-5 8H7l5-8-5-8z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M17 10h14l6 10-6 10H17l6-10-6-10z" fill="${accent}"/>
      </svg>`;
  }
}

export function updateFavicon(brandKey) {
  const accentMap = {
    fachada: "#E85D04",
    lume: "#1D4ED8",
    virada: "#0F9D68",
  };
  const accent = accentMap[brandKey] || "#E85D04";
  const inner = getLogoSvg(brandKey, accent)
    .replaceAll("currentColor", "#ffffff")
    .replace(/viewBox="0 0 40 40"/, 'viewBox="-4 -4 48 48"');
  const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#0B0E14"/>${inner.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`;
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + encodeURIComponent(full);
}
