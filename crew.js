/* Fichas dos jogadores na aba do Mestre: leitura, importação e exportação */
(() => {
  const $ = (s) => document.querySelector(s);
  const say = (m) => (window.toast || alert)(m);
  const list = $("#crewList");
  const opened = new Set();
  const NAMES = { FOR: "Força", AGI: "Agilidade", AST: "Astúcia", VON: "Vontade" };
  const mod = (v) => getAttributeModifier(Number(v) || 0);
  const sg = (n) => (n >= 0 ? "+" + n : String(n));
  const pct = (a, b) => Math.min(100, Math.max(0, ((Number(a) || 0) / Math.max(1, b)) * 100));

  function lore(c) {
    const parts = [["📜 História", c.story], ["🪞 Aparência", c.appearance], ["🎭 Personalidade", c.personality]]
      .filter(([, t]) => t && String(t).trim())
      .map(([l, t]) => `<div><small>${l}</small><p>${esc(t)}</p></div>`);
    return parts.length ? `<div class="crew-lore">${parts.join("")}</div>` : "";
  }

  function trailsRow(c) {
    const chips = (window.TRAIL_DEFS || [])
      .filter((t) => (c.trails || {})[t.id] > 0)
      .map((t) => `<span>${esc(t.name)} <b>${Math.min(t.max, Number(c.trails[t.id]) || 0)}/${t.max}</b></span>`)
      .join("");
    return chips ? `<div class="crew-trails"><small>Trilhas</small><div class="crew-chips">${chips}</div></div>` : "";
  }

  function card(c) {
    const a = c.attributes || {}, f = c.devilFruit || {};
    const hpMax = 10 + mod(a.FOR) * 2, stMax = 6 + mod(a.VON) * 2;
    const chips = [
      `<span>❤️ PV <b>${Number(c.hpCurrent) || 0}/${hpMax}</b></span>`,
      `<span>⚡ PE <b>${Number(c.staminaCurrent) || 0}/${stMax}</b></span>`,
      `<span>🛡️ CA <b>${10 + mod(a.AGI)}</b></span>`,
      ...Object.keys(NAMES).map((k) => `<span title="${NAMES[k]}">${k} <b>${Number(a[k]) || 0}</b> (${sg(mod(a[k]))})</span>`)
    ].join("");
    const row = (l, v) => `<div><small>${l}</small><span>${v ? esc(v) : "—"}</span></div>`;
    const items = (c.inventory || []).map((i) => `<span>🎒 ${esc(i)}</span>`).join("") || "<span>Inventário vazio</span>";
    return `<details class="crew-card" data-id="${esc(c.id)}" ${opened.has(c.id) ? "open" : ""}>
      <summary>
        <span class="crew-avatar">${c.avatarUrl ? `<img src="${esc(c.avatarUrl)}" alt="" />` : "🏴‍☠️"}</span>
        <span class="crew-main"><strong>${esc(c.name || "Novo Pirata")}</strong><small>${c.race ? esc(c.race) + " · " : ""}${esc(c.role || "")}${c.alias ? ` · “${esc(c.alias)}”` : ""}</small></span>
        <span class="crew-mini"><i class="hp" style="--w:${pct(c.hpCurrent, hpMax)}%"></i><i class="st" style="--w:${pct(c.staminaCurrent, stMax)}%"></i></span>
        <span class="crew-bounty">฿ ${Number(c.bounty || 0).toLocaleString("pt-BR")}</span>
      </summary>
      <div class="crew-body">
        <div class="crew-chips">${chips}</div>
        <div class="crew-info">
          ${row("Raça", c.race)}${row("Estilo de combate", c.style)}${row("Sonho", c.dream)}
          ${row("Fruta do Diabo", f.name ? `${f.name} (${f.type})` : "")}${row("Técnica inicial", f.tech)}
          ${row("Arma principal", c.weaponPrimary)}
        </div>
        <div class="crew-chips crew-items">${items}</div>
        ${trailsRow(c)}
        ${lore(c)}
        <div class="crew-actions-row">
          <button type="button" class="btn-mini" data-export="${esc(c.id)}">📤 Exportar</button>
          <button type="button" class="btn-danger-outline" data-del="${esc(c.id)}">🗑️ Remover</button>
        </div>
      </div>
    </details>`;
  }

  function render() {
    if (!list) return;
    list.innerHTML = characters.map(card).join("");
    const n = $("#crewCount");
    if (n) n.textContent = `(${characters.length} ${characters.length === 1 ? "ficha" : "fichas"})`;
  }

  function exportChar(c) {
    if (!c) return;
    const blob = new Blob([JSON.stringify({ app: "onepiece-d20", version: 1, character: c }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const slug = (c.name || "ficha").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "ficha";
    const a = Object.assign(document.createElement("a"), { href: url, download: slug + ".json" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    say(`Ficha de ${c.name || "Novo Pirata"} exportada`);
  }

  function normalize(raw) {
    const d = raw && raw.character ? raw.character : raw;
    if (!d || typeof d !== "object" || !d.attributes) return null;
    const base = createDefaultCharacter();
    const n = (v, lo, hi, def) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def; };
    const s = (v, max = 200) => String(v == null ? "" : v).slice(0, max);
    const ROLES = ["Capitão", "Imediato", "Espadachim", "Franco-Atirador", "Cozinheiro", "Médico", "Navegador", "Carpinteiro", "Músico", "Arqueólogo"];
    const picked = String(d.role || "").split("/").map((r) => r.trim()).filter((r) => ROLES.includes(r)).slice(0, 2);
    const df = d.devilFruit || {};
    return {
      ...base,
      id: /^[\w-]{1,40}$/.test(d.id || "") ? d.id : base.id,
      name: s(d.name), alias: s(d.alias), race: s(d.race, 40), style: s(d.style), dream: s(d.dream),
      role: picked.length ? picked.join(" / ") : "Capitão",
      bounty: n(d.bounty, 0, 1e12, 0),
      avatarUrl: /^data:image\//.test(d.avatarUrl || "") ? d.avatarUrl : "",
      hpCurrent: n(d.hpCurrent, 0, 999, 10), staminaCurrent: n(d.staminaCurrent, 0, 999, 6),
      attributes: { FOR: n(d.attributes.FOR, 0, 4, 0), AGI: n(d.attributes.AGI, 0, 4, 0), AST: n(d.attributes.AST, 0, 4, 0), VON: n(d.attributes.VON, 0, 4, 0) },
      /* Fruta bloqueada pelo Mestre: ignora o que vier no arquivo importado */
      devilFruit: LIBERAR_FRUTA_DO_DIABO ? { name: s(df.name), type: ["Paramecia", "Zoan", "Logia"].includes(df.type) ? df.type : "Paramecia", tech: s(df.tech) } : { name: "", type: "Paramecia", tech: "" },
      trails: (() => {
        const capLevel = Math.max(1, Math.min(4, Number(typeof NIVEL_MAXIMO_DE_TRILHA === "number" ? NIVEL_MAXIMO_DE_TRILHA : 1)));
        let best = null;
        (window.TRAIL_DEFS || []).forEach((t) => {
          const allowed = t.id === "haki" ? LIBERAR_HAKI : t.id === "akuma" ? LIBERAR_FRUTA_DO_DIABO : true;
          const v = Math.round(n((d.trails || {})[t.id], 0, t.max, 0));
          if (allowed && v > 0 && (!best || v > best.v)) best = { id: t.id, v };
        });
        return best ? { [best.id]: Math.min(best.v, capLevel, 4) } : {};
      })(),
      weaponPrimary: s(d.weaponPrimary),
      story: s(d.story, 5000), appearance: s(d.appearance, 5000), personality: s(d.personality, 5000),
      inventory: Array.isArray(d.inventory) ? d.inventory.slice(0, 100).map((i) => s(i, 100)) : []
    };
  }

  async function importFiles(files) {
    let added = 0, updated = 0;
    for (const file of files) {
      try {
        const raw = JSON.parse(await file.text());
        for (const item of Array.isArray(raw) ? raw : [raw]) {
          const c = normalize(item);
          if (!c) continue;
          const i = characters.findIndex((x) => x.id === c.id);
          if (i >= 0) { characters[i] = c; updated++; } else { characters.push(c); added++; }
        }
      } catch (e) { /* arquivo inválido: ignorado */ }
    }
    if (!added && !updated) return say("Nenhuma ficha válida encontrada no arquivo.");
    saveLocalCharacters();
    renderCharacterSelector();
    renderActiveCharacter();
    say(`${added} nova(s), ${updated} atualizada(s)`);
  }

  const originalEnemies = window.renderMasterEnemies;
  window.renderMasterEnemies = function () {
    const r = originalEnemies.apply(this, arguments);
    const grid = document.querySelector("#enemiesListContainer, #enemiesGrid, .enemies-grid");
    if (grid && !masterEnemies.length) grid.innerHTML = '<p class="empty-note">Nenhum inimigo cadastrado ainda. Crie o primeiro no formulário.</p>';
    return r;
  };

  /* Reaproveita o salvamento existente para manter a lista em dia */
  const originalSave = window.saveLocalCharacters;
  window.saveLocalCharacters = function () {
    let r;
    try {
      r = originalSave.apply(this, arguments);
    } catch (err) {
      say("Não foi possível salvar: o armazenamento do navegador está cheio.");
    }
    render();
    return r;
  };

  document.addEventListener("DOMContentLoaded", () => {
    render();
    document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", render));
    $("#btnExportSheet").addEventListener("click", () => exportChar(getActiveChar()));
    $("#btnImportSheet").addEventListener("click", () => $("#importSheetFile").click());
    $("#importSheetFile").addEventListener("change", (e) => { importFiles([...e.target.files]); e.target.value = ""; });
    list.addEventListener("toggle", (e) => {
      const d = e.target;
      if (d.dataset && d.dataset.id) d.open ? opened.add(d.dataset.id) : opened.delete(d.dataset.id);
    }, true);
    list.addEventListener("click", (e) => {
      const ex = e.target.closest("[data-export]"), del = e.target.closest("[data-del]");
      if (ex) exportChar(characters.find((c) => c.id === ex.dataset.export));
      if (del) {
        if (characters.length <= 1) return say("Mantenha pelo menos uma ficha na tripulação.");
        if (!confirm("Remover esta ficha desta lista?")) return;
        characters = characters.filter((c) => c.id !== del.dataset.del);
        if (!characters.some((c) => c.id === activeCharId)) activeCharId = characters[0].id;
        saveLocalCharacters();
        renderCharacterSelector();
        renderActiveCharacter();
      }
    });
  });
})();