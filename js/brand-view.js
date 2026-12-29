/* ==========================================================================
   Renderização dinâmica da landing comercial para a marca ativa
   ========================================================================== */

import { getLogoSvg } from "./logos.js";

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function showToast(msg) {
  const el = document.getElementById("lab-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => el.classList.remove("is-visible"), 2500);
}

const SEGMENT_ICONS = {
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h14M6 17a2 2 0 1 1-4 0m18 0a2 2 0 1 1-4 0M3 12l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 7l2 5v4H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
  health: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M9 5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M12 10v6M9 13h6"/></svg>',
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3c2 2 2 6 0 8v10M15 3v7"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>',
};

export function renderBrandLanding(brand, caseStudy, currentTheme, segments = []) {
  // Header lockup
  const logoHtml = `${getLogoSvg(brand.key)}<span>${esc(brand.name)}</span>`;
  const headerLogo = document.getElementById("header-logo-lockup");
  const drawerLogo = document.getElementById("drawer-logo-lockup");
  const footerLogo = document.getElementById("footer-logo-lockup");
  if (headerLogo) headerLogo.innerHTML = logoHtml;
  if (drawerLogo) drawerLogo.innerHTML = logoHtml;
  if (footerLogo) footerLogo.innerHTML = logoHtml;

  const headerCta = document.getElementById("header-cta-btn");
  if (headerCta) headerCta.textContent = brand.primaryCta;

  // Hero
  const heroBg = document.getElementById("hero-bg-img");
  if (heroBg) {
    heroBg.src = brand.heroImage;
    heroBg.alt = brand.heroImageAlt;
  }
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("hero-eyebrow", brand.heroEyebrow);
  setText("hero-title", brand.heroTitle);
  setText("hero-subtitle", brand.heroSubtitle);
  setText("hero-primary-cta", brand.primaryCta);
  setText("hero-secondary-cta", brand.secondaryCta);

  const heroStats = document.getElementById("hero-stats");
  if (heroStats) {
    heroStats.innerHTML = brand.stats
      .map((s) => `<div class="hero-stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
      .join("");
  }

  // Segmentos atendidos
  const segmentsGrid = document.getElementById("segments-grid");
  if (segmentsGrid && Array.isArray(segments)) {
    segmentsGrid.innerHTML = segments
      .map(
        (seg) => `
        <div class="segment-card">
          <span class="segment-icon">${SEGMENT_ICONS[seg.icon] || SEGMENT_ICONS.briefcase}</span>
          <strong class="segment-title">${esc(seg.title)}</strong>
          <span class="segment-hint">${esc(seg.hint)}</span>
        </div>`
      )
      .join("");
  }

  // Exemplo Antes & Depois
  setText("case-badge", caseStudy.badge);
  setText("case-summary", caseStudy.summary);
  const caseImg = document.getElementById("case-preview-img");
  const previewMode = currentTheme === "dark" ? "dark" : "light";
  if (caseImg) {
    caseImg.src = previewMode === "dark" ? caseStudy.darkImage : caseStudy.lightImage;
    caseImg.alt = `Exemplo demonstrativo de redesign no modo ${previewMode === "dark" ? "escuro" : "claro"}`;
  }
  document.querySelectorAll("[data-case-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-case-mode") === previewMode);
  });

  const caseMetrics = document.getElementById("case-metrics");
  if (caseMetrics) {
    caseMetrics.innerHTML = caseStudy.metrics
      .map((m) => `<div class="case-metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`)
      .join("");
  }
  const beforeList = document.getElementById("case-before-list");
  if (beforeList) beforeList.innerHTML = caseStudy.before.map((i) => `<li>${esc(i)}</li>`).join("");
  const afterList = document.getElementById("case-after-list");
  if (afterList) afterList.innerHTML = caseStudy.after.map((i) => `<li>${esc(i)}</li>`).join("");

  // Como funciona
  const stepsGrid = document.getElementById("steps-grid");
  if (stepsGrid) {
    stepsGrid.innerHTML = brand.steps
      .map(
        (st) => `
        <article class="step-card">
          <span class="step-num">${esc(st.num)}</span>
          <h3>${esc(st.title)}</h3>
          <p>${esc(st.desc)}</p>
        </article>`
      )
      .join("");
  }

  // Entregas
  const delGrid = document.getElementById("deliverables-grid");
  if (delGrid) {
    delGrid.innerHTML = brand.deliverables
      .map(
        (d) => `
        <article class="deliverable-item">
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.desc)}</p>
        </article>`
      )
      .join("");
  }

  // História + Pitch WhatsApp
  setText("story-eyebrow", brand.story.eyebrow);
  setText("story-title", brand.story.title);
  const storyBody = document.getElementById("story-paragraphs");
  if (storyBody) {
    storyBody.innerHTML = brand.story.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  }
  setText("tone-badge", brand.toneBadge);
  setText("pitch-bubble", brand.story.whatsappPitch);

  // Planos
  const plansGrid = document.getElementById("plans-grid");
  if (plansGrid) {
    plansGrid.innerHTML = brand.plans
      .map(
        (p) => `
        <article class="plan-card ${p.featured ? "is-featured" : ""}">
          <div>
            <span class="badge ${p.featured ? "badge-accent" : "badge-neutral"}">${esc(p.badge)}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <div class="plan-price">${esc(p.price)}</div>
          <p class="plan-desc">${esc(p.desc)}</p>
          <ul class="plan-list">
            ${p.items.map((it) => `<li>${esc(it)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // FAQ accordion
  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = brand.faq
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${esc(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer">${esc(item.a)}</div>
        </div>`
      )
      .join("");
    faqList.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const isOpen = parent.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // Assinatura no rodapé dos clientes
  const sigSamples = document.getElementById("signature-samples");
  if (sigSamples) {
    const svg = getLogoSvg(brand.key, brand.palette[0].hex);
    sigSamples.innerHTML = `
      <div class="sig-sample is-light">
        <span style="font-size:.82rem;color:#64748b">Rodapé de cliente (modo claro)</span>
        <span class="sig-chip" style="color:#0f172a">${svg}<span>${esc(brand.footerSignatureLabel)}</span></span>
      </div>
      <div class="sig-sample is-dark">
        <span style="font-size:.82rem;color:rgba(241,245,249,.65)">Rodapé de cliente (modo escuro)</span>
        <span class="sig-chip" style="color:#f8fafc">${svg}<span>${esc(brand.footerSignatureLabel)}</span></span>
      </div>
    `;
  }

  setText("footer-tagline", `${brand.tagline} · ${brand.typographyLabel}`);
}

export function bindCaseAndPitchActions(getCurrentCaseStudy, getCurrentBrand) {
  document.querySelectorAll("[data-case-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-case-mode");
      const cs = getCurrentCaseStudy();
      const img = document.getElementById("case-preview-img");
      if (img && cs) {
        img.src = mode === "dark" ? cs.darkImage : cs.lightImage;
      }
      document.querySelectorAll("[data-case-mode]").forEach((b) => {
        b.classList.toggle("is-active", b.getAttribute("data-case-mode") === mode);
      });
    });
  });

  document.getElementById("copy-pitch-btn")?.addEventListener("click", async () => {
    const brand = getCurrentBrand();
    if (!brand) return;
    try {
      await navigator.clipboard.writeText(brand.story.whatsappPitch);
      showToast(`Texto da ${brand.name} copiado!`);
    } catch {
      showToast("Selecione e copie o texto acima.");
    }
  });
}
