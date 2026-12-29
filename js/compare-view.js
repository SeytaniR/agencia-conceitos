/* ==========================================================================
   Visão Comparativa: 3 marcas lado a lado + escolha da favorita
   ========================================================================== */

import { getLogoSvg } from "./logos.js";
import { showToast } from "./brand-view.js";

const PICK_KEY = "agency_lab_favorite_brand";

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const FONT_FAMILIES = {
  fachada: '"Space Grotesk", sans-serif',
  lume: '"Newsreader", Georgia, serif',
  virada: '"Outfit", sans-serif',
};

export function renderCompareView(data, onOpenBrand) {
  const container = document.getElementById("compare-content");
  if (!container) return;

  let picked = "";
  try {
    picked = localStorage.getItem(PICK_KEY) || "";
  } catch {
    // ignora
  }

  const order = data.brandOrder || ["fachada", "lume", "virada"];
  const brands = order.map((k) => data.brands[k]);

  function draw() {
    const pickedBrand = picked ? data.brands[picked] : null;
    container.innerHTML = `
      <div class="section-head">
        <span class="eyebrow">Comparativo Executivo</span>
        <h2 class="section-title">As 3 marcas lado a lado</h2>
        <p class="section-lead">Compare logo em fundo claro e escuro, cores, tipografia e posicionamento comercial. Marque a sua favorita para gerar a mensagem pronta pro seu sócio.</p>
      </div>

      <div class="compare-grid">
        ${brands
          .map((b) => {
            const accent = b.palette[0].hex;
            const svg = getLogoSvg(b.key, accent);
            const isPicked = picked === b.key;
            return `
            <article class="cmp-card ${isPicked ? "is-picked" : ""}" style="--cmp-accent:${accent}">
              <div class="cmp-card-top">
                <span class="cmp-num">Conceito ${esc(b.number)}</span>
                <span class="badge ${isPicked ? "badge-accent" : "badge-neutral"}" style="${isPicked ? `background:${accent}1f;color:${accent}` : ""}">${isPicked ? "Favorita" : esc(b.lineLabel.split("·")[0].trim())}</span>
              </div>

              <div class="cmp-logo-previews">
                <div class="cmp-logo-box is-light" style="font-family:${FONT_FAMILIES[b.key]}">${svg}<span>${esc(b.shortName)}</span></div>
                <div class="cmp-logo-box is-dark" style="font-family:${FONT_FAMILIES[b.key]}">${svg}<span>${esc(b.shortName)}</span></div>
              </div>

              <div>
                <h3 class="cmp-name" style="font-family:${FONT_FAMILIES[b.key]}">${esc(b.name)}</h3>
                <p class="cmp-tagline">${esc(b.tagline)}</p>
              </div>

              <div class="cmp-swatches">
                ${b.palette.map((p) => `<span class="swatch"><i style="background:${p.hex}"></i>${esc(p.name)}</span>`).join("")}
              </div>

              <ul class="cmp-points">
                ${b.compare.strengths.map((s) => `<li>${esc(s)}</li>`).join("")}
              </ul>

              <div class="cmp-tradeoff"><strong>Ponto de atenção:</strong> ${esc(b.compare.tradeoff)}</div>

              <div class="cmp-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-cmp-open="${esc(b.key)}">Abrir site completo</button>
                <button type="button" class="btn btn-primary btn-sm" style="background:${accent}" data-cmp-pick="${esc(b.key)}">${isPicked ? "Selecionada ✓" : "Escolher esta"}</button>
              </div>
            </article>`;
          })
          .join("")}
      </div>

      <div class="cmp-table-card">
        <div class="cmp-table-scroll">
          <table class="cmp-table">
            <thead>
              <tr>
                <th>Critério</th>
                ${brands.map((b) => `<th style="font-family:${FONT_FAMILIES[b.key]}">${esc(b.name)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${data.comparisonRows
                .map(
                  (row) => `
                  <tr>
                    <th>${esc(row.label)}</th>
                    ${brands.map((b) => `<td>${esc(b.compare[row.key])}</td>`).join("")}
                  </tr>`
                )
                .join("")}
              <tr>
                <th>Assinatura no rodapé</th>
                ${brands.map((b) => `<td><em>"${esc(b.footerSignatureLabel)}"</em></td>`).join("")}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="verdict-bar">
        <div>
          <h3>${pickedBrand ? `Seu voto atual: ${esc(pickedBrand.name)}` : "Qual das 3 combina mais com vocês?"}</h3>
          <p>${pickedBrand ? "Copie a mensagem abaixo ou envie direto no WhatsApp do seu amigo para fechar a decisão." : "Clique em 'Escolher esta' em uma das opções acima para montar o resumo."}</p>
        </div>
        <div class="verdict-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="copy-verdict-btn">Copiar voto</button>
          <a class="btn btn-primary btn-sm" id="wa-verdict-btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(buildVerdictText(pickedBrand))}">Enviar no WhatsApp</a>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-cmp-open]").forEach((btn) => {
      btn.addEventListener("click", () => onOpenBrand(btn.getAttribute("data-cmp-open")));
    });

    container.querySelectorAll("[data-cmp-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        picked = btn.getAttribute("data-cmp-pick");
        try {
          localStorage.setItem(PICK_KEY, picked);
        } catch {
          // ignora
        }
        draw();
        showToast(`${data.brands[picked].name} marcada como favorita!`);
      });
    });

    document.getElementById("copy-verdict-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(buildVerdictText(pickedBrand));
        showToast("Resumo do voto copiado!");
      } catch {
        showToast("Escolha uma marca e tente copiar novamente.");
      }
    });
  }

  function buildVerdictText(brand) {
    const pageUrl = `${location.origin}${location.pathname}#comparar`;
    if (!brand) {
      return `Olha o site com os 3 conceitos da nossa agência (Fachada Digital, Lume Studio e Virada Digital) para escolhermos juntos: ${pageUrl}`;
    }
    return `Olha, testei os 3 conceitos no site e curti mais a "${brand.name}" (${brand.lineLabel}) — "${brand.tagline}". O que tu acha? Confere aqui: ${location.origin}${location.pathname}#${brand.key}`;
  }

  draw();
}
