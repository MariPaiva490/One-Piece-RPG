/* Arsenal de armas e catálogo de itens — clique para escolher, ou escreva o seu próprio */
(() => {
  const $ = (s) => document.querySelector(s);
  const parse = (txt, keys) => {
    let cat = "";
    const out = [];
    txt.trim().split("\n").forEach((l) => {
      l = l.trim();
      if (!l) return;
      if (l[0] === "#") { cat = l.slice(1).trim(); return; }
      const p = l.split("|"), o = { cat };
      keys.forEach((k, i) => (o[k] = (p[i] || "").trim()));
      out.push(o);
    });
    return out;
  };

  /* nome | dano | atributo | observação */
  const WEAPONS = parse(`
# Lâminas
Katana|1d8 (1 mão) / 1d10 (2 mãos) cortante|FOR ou AGI
Sabre|1d8 cortante|AGI ou FOR
Alfanje (Cutlass)|1d6 cortante|AGI ou FOR
Espada Longa|1d8 / 1d10 (2 mãos) cortante|FOR
Espadão (Greatsword)|2d6 cortante|FOR|Pesada, 2 mãos
Nodachi / Zanbato|1d12 ou 2d6 cortante|FOR|Pesada, 2 mãos, alcance +1,5m
Florete (Rapier)|1d8 perfurante|AGI
Adaga / Faca|1d4 perfurante|AGI|Arremesso
Kukri|1d6 cortante|AGI ou FOR
Machado de Mão|1d6 cortante|FOR|Arremesso
Machado de Batalha|1d8 / 1d10 (2 mãos) cortante|FOR
Garras (Tekko-kagi)|1d6 cortante|AGI ou FOR
# Haste e Concussão
Jo|1d6 contundente|AGI ou FOR
Bo|1d8 contundente|AGI ou FOR|2 mãos
Lança|1d6 / 1d8 (2 mãos) perfurante|FOR|Arremesso
Tridente|1d8 / 1d10 (2 mãos) perfurante|FOR
Alabarda / Naginata|1d10 cortante|FOR|Pesada, 2 mãos, alcance +1,5m
Foice de Mão|1d4 cortante|AGI ou FOR
Foice de Cabo Longo|1d10 cortante|FOR|2 mãos
Clava|1d6 contundente|FOR
Kanabo|1d12 ou 2d6 contundente|FOR|Pesada, 2 mãos
Maça|1d6 contundente|FOR
Mangual (Morning Star)|1d8 contundente/perfurante|FOR
Tonfa / Nunchaku|1d6 contundente|AGI ou FOR
Jitte|1d4 contundente|AGI ou FOR|+2 para desarmar ou aparar
Martelo Leve|1d4 contundente|FOR
Martelo de Guerra|1d8 / 1d10 (2 mãos) contundente|FOR
Marreta|2d6 contundente|FOR|Pesada, 2 mãos
# Fogo e Projéteis
Pistola Flintlock|1d10 perfurante|AGI|Recarga: 1 ação
Revólver|1d8 perfurante|AGI|6 tiros antes de recarregar
Mosquete|1d12 perfurante|AGI ou AST|2 mãos, recarga: 1 ação
Rifle|2d6 perfurante|AGI ou AST|2 mãos, longo alcance
Escopeta / Bacamarte|2d6 perfurante|AGI|Curto alcance, acerta em cone
Bazuca / Canhão Portátil|3d8 ou 4d6 explosivo|FOR (segurar) / AST (mirar)|Dano em área
Arco Curto|1d6 perfurante|AGI ou FOR
Arco Longo|1d8 perfurante|AGI ou FOR
Besta Leve|1d8 perfurante|AGI ou AST
Besta Pesada|1d10 perfurante|AGI ou AST
Estilingue|1d4 contundente|AGI ou AST|Ideal para munições especiais
Zarabatana|1 perfurante|AGI ou AST|Aplica venenos ou dardos especiais
Shuriken|1d4 cortante|AGI|Arremesso
Kunai|1d4 perfurante|AGI ou FOR|Arremesso
Chakram|1d6 cortante|AGI|Arremesso
# Outros
Soco Inglês|1d4 contundente|FOR|Soma ao dano desarmado
Chicote|1d4 cortante|AGI|Alcance +1,5m
Corrente|1d6 contundente|FOR|Alcance +1,5m, agarrar e desarmar
Kusari-fundo|1d6 contundente|AGI ou FOR|Alcance +1,5m
Escudo|+2 na Defesa (golpe: 1d4 contundente)|FOR
Granada / Bomba|3d6 explosivo|AST|Área; alvo testa AGI para metade
Dinamite|3d6 a 5d6 explosivo|AST|Dano em área
Ferramenta Adaptada|1d4 a 1d8 contundente ou cortante|FOR ou AST|Depende de como usa
`, ["name", "dmg", "attr", "note"]);

  /* nome | para que serve */
  const ITEMS = parse(`
# Navegação
Log Pose|Sem teste para ler; AST para rotas e anomalias magnéticas
Eternal Pose|Aponta para a ilha marcada; AST para descobrir qual é
Bússola e Mapas Náuticos|AST para traçar rotas e ler cartas náuticas
Luneta|AST para detalhes ao longe; AGI em navio balançando
Vivre Card|Puxa na direção do dono; AST para avaliar o estado dele
Corda e Gancho de Escalada|AGI para arremessar; FOR para puxar peso
# Comunicação
Den Den Mushi|AST para identificar ruídos e rastrear chamadas
Baby Den Den Mushi|AGI para ocultar; AST para coordenar sinais
Black Den Den Mushi|AST para grampear e interceptar
Câmera Den Den Mushi|AGI para registrar rápido; AST para enquadrar provas
Dial|AST para ativar; FOR ou AGI conforme o efeito
# Medicina e Sobrevivência
Kit de Primeiros Socorros|AST para estancar, imobilizar e costurar
Ervas Medicinais e Antídotos|AST para identificar; VON para resistir ao veneno
Rações de Viagem|AST para racionar; VON contra fome e fadiga
Barril de Água|AST para racionar; VON contra sede e fadiga
Cantil e Filtro Portátil|AST para purificar água; VON em áreas áridas
Roupas Climáticas|Reduzem penalidades de frio e calor; VON em clima extremo
Equipamento de Mergulho|AGI nadar; AST gerenciar o ar; VON manter a calma
# Combate e Tática
Bomba de Fumaça|AGI para lançar ou escapar; AST para emboscada
Bomba de Clarão|AGI para lançar ou escapar; AST para emboscada
Pólvora e Munição Extra|AST para manter seca e fabricar cargas
Algemas Comuns|FOR para imobilizar; AGI para algemar ou escapar
Algemas de Kairoseki|AGI ou FOR para prender; anulam Akuma no Mi
Óleo Inflamável e Pederneira|AGI para espalhar e acender; AST para armadilhas
Óculos de Proteção|Protegem os olhos; AST para manter a percepção
# Tesouros e Cotidiano
Berries|AST para barganhar e notar notas falsas
Cartaz de Procurado|AST para analisar pistas e descobrir informações
Ferramentas de Reparo|AST para diagnosticar; FOR em reparos pesados
Instrumento Musical|AST ou AGI para animar, acalmar ou distrair
`, ["name", "desc"]);

  function picker({ list, label, openText, cardHtml, onPick, isOn }) {
    const cats = [...new Set(list.map((x) => x.cat))];
    const wrap = document.createElement("div");
    wrap.className = "picker-wrap";
    wrap.innerHTML = `<button type="button" class="btn-secondary picker-toggle">${openText}</button>
      <div class="picker"><div class="picker-inner">
        <input type="search" class="picker-search" placeholder="Buscar ${label}..." aria-label="Buscar ${label}" />
        <div class="picker-cats"><button type="button" class="pk-cat on" data-cat="">Todos</button>${cats.map((c) => `<button type="button" class="pk-cat" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <div class="picker-grid">${list.map((x, i) => `<button type="button" class="pick-card" data-i="${i}">${cardHtml(x)}</button>`).join("")}</div>
        <p class="picker-empty" hidden>Nada encontrado. Você pode digitar o seu próprio no campo acima.</p>
      </div></div>`;
    const panel = wrap.querySelector(".picker"), toggle = wrap.querySelector(".picker-toggle");
    const search = wrap.querySelector(".picker-search"), grid = wrap.querySelector(".picker-grid");
    const empty = wrap.querySelector(".picker-empty"), cards = [...grid.children];
    let cat = "";

    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let n = 0;
      cards.forEach((c) => {
        const x = list[c.dataset.i];
        const show = (!cat || x.cat === cat) && (!q || Object.values(x).join(" ").toLowerCase().includes(q));
        c.hidden = !show;
        if (show) { c.style.setProperty("--i", n++); c.style.animation = "none"; }
      });
      void grid.offsetWidth;
      cards.forEach((c) => (c.style.animation = ""));
      empty.hidden = n > 0;
    };
    const mark = () => cards.forEach((c) => c.classList.toggle("on", !!isOn(list[c.dataset.i])));
    const close = () => { panel.classList.remove("open"); toggle.classList.remove("is-open"); };

    toggle.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      toggle.classList.toggle("is-open", open);
      if (open) { mark(); apply(); }
    });
    search.addEventListener("input", apply);
    wrap.querySelector(".picker-cats").addEventListener("click", (e) => {
      const b = e.target.closest(".pk-cat");
      if (!b) return;
      cat = b.dataset.cat;
      wrap.querySelectorAll(".pk-cat").forEach((x) => x.classList.toggle("on", x === b));
      apply();
    });
    grid.addEventListener("click", (e) => {
      const c = e.target.closest(".pick-card");
      if (c) onPick(list[c.dataset.i], close);
    });
    return { wrap, mark };
  }

  /* ----- Arma principal ----- */
  const wInput = $("#weaponPrimary");
  const info = Object.assign(document.createElement("div"), { id: "weaponInfo", hidden: true });
  const findW = (n) => WEAPONS.find((w) => w.name.toLowerCase() === String(n).trim().toLowerCase());
  const ATTR_KEYS = ["FOR", "AGI", "AST", "VON"];
  /* Extrai as opções de dado do texto de dano: "1d8 (1 mão) / 1d10 (2 mãos)" vira duas opções */
  const diceOf = (w) => {
    const out = [], re = /(\d+)d(\d+)(?:\s*\(([^)]*)\))?/g;
    let m;
    while ((m = re.exec(w.dmg))) out.push({ n: +m[1], f: +m[2], label: m[3] && /mão/.test(m[3]) ? m[3] : "" });
    if (!out.length) { const f = w.dmg.match(/^\d+/); if (f) out.push({ flat: +f[0] }); }
    return out;
  };
  let shown = null, sel = 0, opts = [];
  const showInfo = () => {
    const w = findW(wInput.value);
    if (w === shown) return;
    shown = w;
    if (!w) { info.hidden = true; return; }
    info.hidden = false;
    sel = 0;
    opts = diceOf(w);
    const chips = opts.length > 1 ? `<div class="winfo-variants">${opts.map((d, i) => `<button type="button" class="winfo-chip${i ? "" : " on"}" data-v="${i}">${d.n}d${d.f}${d.label ? " · " + esc(d.label) : ""}</button>`).join("")}</div>` : "";
    info.innerHTML = `<div class="winfo-dmg">${esc(w.dmg)}</div><div><strong>${esc(w.name)}</strong><span class="winfo-attr">Atributo: ${esc(w.attr)} (soma ao dano)</span>${w.note ? `<small>${esc(w.note)}</small>` : ""}</div>
      <div class="winfo-actions">${chips}
        <label class="winfo-crit"><input type="checkbox" /> Crítico (dados em dobro)</label>
        <button type="button" class="btn-primary" data-act="dmg">💥 Rolar dano</button>
        <div class="winfo-result" aria-live="polite"></div>
      </div>`;
    info.classList.remove("pop");
    void info.offsetWidth;
    info.classList.add("pop");
  };
  const weapons = picker({
    list: WEAPONS, label: "armas", openText: "⚔️ Escolher do arsenal",
    cardHtml: (w) => `<strong>${esc(w.name)}</strong><span class="pick-dmg">${esc(w.dmg)}</span><small>${esc(w.attr)}${w.note ? " · " + esc(w.note) : ""}</small>`,
    isOn: (w) => findW(wInput.value) === w,
    onPick: (w, close) => {
      wInput.value = w.name;
      wInput.dispatchEvent(new Event("input", { bubbles: true }));
      saveLocalCharacters();
      showInfo();
      weapons.mark();
      close();
      toast(`${w.name} equipada como arma principal`);
    }
  });
  wInput.parentElement.append(info, weapons.wrap);

  /* ----- Rolagem de ataque e dano ----- */
  let busy = false;
  info.addEventListener("click", (e) => {
    const w = shown;
    if (!w) return;
    const chip = e.target.closest("[data-v]");
    if (chip) {
      sel = +chip.dataset.v;
      info.querySelectorAll("[data-v]").forEach((b) => b.classList.toggle("on", b === chip));
      return;
    }
    const act = e.target.closest("[data-act]");
    if (!act) return;
    const c = getActiveChar();
    const keys = ATTR_KEYS.filter((k) => w.attr.includes(k));
    const k = keys.sort((a, b) => (Number(c.attributes[b]) || 0) - (Number(c.attributes[a]) || 0))[0] || "FOR";
    if (busy) return;
    busy = true;
    const mod = Number(c.attributes[k]) || 0; /* o dano soma o VALOR do atributo */
    const d = opts[sel] || { flat: 0 };
    const crit = info.querySelector(".winfo-crit input").checked;
    const out = info.querySelector(".winfo-result");
    const rolls = d.flat != null ? [] : Array.from({ length: d.n * (crit ? 2 : 1) }, () => 1 + Math.floor(Math.random() * d.f));
    const base = d.flat != null ? d.flat : rolls.reduce((a, b) => a + b, 0);
    const total = Math.max(0, base + mod);
    out.classList.remove("done", "crit");
    void out.offsetWidth;
    try { playCoinSound(); } catch (err) { /* som é opcional */ }
    let i = 0;
    const span = (d.f || 4) * (d.n || 1) * (crit ? 2 : 1);
    const iv = setInterval(() => {
      out.textContent = "🎲 " + (1 + Math.floor(Math.random() * span));
      if (++i < 9) return;
      clearInterval(iv);
      out.innerHTML = `Dano: <b>${total}</b> <small>${d.flat != null ? d.flat : rolls.join(" + ")} ${mod >= 0 ? "+" : "−"} ${Math.abs(mod)} (${k})</small>`;
      out.classList.add("done");
      out.classList.toggle("crit", crit);
      busy = false;
    }, 60);
  });

  /* ----- Inventário ----- */
  const has = (c, name) => (c.inventory || []).some((i) => i.toLowerCase() === name.toLowerCase());
  const items = picker({
    list: ITEMS, label: "itens", openText: "🎒 Abrir catálogo de itens",
    cardHtml: (it) => `<strong>${esc(it.name)}</strong><small>${esc(it.desc)}</small><span class="pick-add">+ adicionar</span>`,
    isOn: (it) => has(getActiveChar(), it.name),
    onPick: (it) => {
      const c = getActiveChar();
      if (has(c, it.name)) return toast(`${it.name} já está no inventário.`);
      c.inventory = c.inventory || [];
      c.inventory.push(it.name);
      renderInventoryList(c);
      saveLocalCharacters();
      toast(`${it.name} adicionado ao inventário`);
    }
  });
  $(".add-item-form").after(items.wrap);
  new MutationObserver(() => items.mark()).observe($("#inventoryList"), { childList: true });

  /* Mantém tudo em dia ao digitar, trocar de personagem ou carregar */
  const refresh = () => setTimeout(() => { showInfo(); weapons.mark(); items.mark(); }, 0);
  ["click", "change", "input"].forEach((ev) => document.addEventListener(ev, refresh));
  document.addEventListener("DOMContentLoaded", refresh);
})();