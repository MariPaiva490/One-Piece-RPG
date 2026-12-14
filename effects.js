/* Efeitos visuais e de interação — não altera a lógica da ficha */
(() => {
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Avisos no lugar dos alert() */
  const wrap = Object.assign(document.createElement("div"), { className: "toast-wrap" });
  document.body.append(wrap);
  window.toast = (msg) => {
    const t = Object.assign(document.createElement("div"), { className: "toast", textContent: msg });
    wrap.append(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 2600);
  };
  window.alert = window.toast;

  /* Brilho que segue o mouse nos cards */
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".sheet-card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* Cartaz WANTED inclina com o mouse */
  const poster = $(".wanted-poster");
  if (poster && !reduce) {
    poster.addEventListener("pointermove", (e) => {
      const r = poster.getBoundingClientRect();
      poster.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg");
      poster.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 10 + "deg");
    });
    poster.addEventListener("pointerleave", () => {
      poster.style.setProperty("--rx", "0deg");
      poster.style.setProperty("--ry", "0deg");
    });
  }

  /* Parallax leve no banner */
  const hero = $("#heroBanner");
  if (hero && !reduce) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 2);
      hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
  }

  /* Recompensa sobe contando */
  const bounty = $("#posterBountyDisplay");
  if (bounty) {
    let shown = 0, last = "", id = 0;
    const num = (s) => Number(s.replace(/\D/g, "")) || 0;
    new MutationObserver(() => {
      const txt = bounty.textContent;
      if (txt === last) return;
      const to = num(txt), from = shown;
      shown = to;
      if (reduce || from === to) return;
      const my = ++id, t0 = performance.now();
      (function frame(t) {
        if (my !== id) return;
        const k = Math.min(1, (t - t0) / 700);
        last = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))).toLocaleString("pt-BR");
        bounty.textContent = last;
        if (k < 1) requestAnimationFrame(frame);
      })(t0);
    }).observe(bounty, { childList: true });
  }

  /* Barra de PV pulsa quando está baixa */
  const hp = $("#hpBarFill");
  if (hp) {
    new MutationObserver(() => {
      hp.parentElement.classList.toggle("low", parseFloat(hp.style.width) <= 30);
    }).observe(hp, { attributes: true, attributeFilter: ["style"] });
  }

  /* Dado: números embaralham antes de assentar; 20 solta moedas */
  const burst = window.coinBurst = (el) => {
    for (let i = 0; i < 14; i++) {
      const s = Object.assign(document.createElement("i"), { className: "burst", textContent: "฿" });
      const a = (i / 14) * Math.PI * 2, d = 60 + Math.random() * 50;
      s.style.setProperty("--dx", Math.cos(a) * d + "px");
      s.style.setProperty("--dy", Math.sin(a) * d + "px");
      el.append(s);
      setTimeout(() => s.remove(), 1000);
    }
  };
  const arena = $("#diceArena"), summary = $("#rollSummary");
  if (arena && !reduce) {
    let rolling = false;
    new MutationObserver(() => {
      if (rolling) return;
      const die = arena.querySelector(".berry-die");
      if (!die) return;
      const n = die.querySelector(".coin-number"), final = n.textContent;
      rolling = true;
      summary.style.opacity = ".1";
      die.classList.add("rolling");
      let i = 0;
      const iv = setInterval(() => {
        n.textContent = 1 + Math.floor(Math.random() * 20);
        if (++i > 9) {
          clearInterval(iv);
          n.textContent = final;
          die.classList.remove("rolling");
          summary.style.opacity = "";
          rolling = false;
          if (die.classList.contains("crit")) burst(die);
        }
      }, 60);
    }).observe(arena, { childList: true });
  }

  /* Fechar o modal com ESC ou clicando fora */
  const modal = $("#diceModal");
  if (modal) {
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.add("hidden"); });
    modal.addEventListener("pointerdown", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
  }
})();

/* Moeda de berry nos atributos: gira e mostra o resultado na própria face */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-coin-attr]").forEach((btn) => {
    const key = btn.dataset.coinAttr;
    const val = btn.querySelector(".coin-val");
    const total = btn.parentElement.querySelector(".coin-total");
    let busy = false;
    btn.addEventListener("click", () => {
      if (busy) return;
      busy = true;
      const mod = getAttributeModifier(getActiveChar().attributes[key]);
      const d20 = Math.floor(Math.random() * 20) + 1;
      btn.classList.remove("crit", "fumble");
      btn.classList.add("spinning", "rolled");
      total.textContent = "Girando…";
      playCoinSound();
      let i = 0;
      const iv = setInterval(() => {
        val.textContent = 1 + Math.floor(Math.random() * 20);
        if (++i < (reduce ? 1 : 14)) return;
        clearInterval(iv);
        val.textContent = d20;
        btn.classList.remove("spinning");
        total.innerHTML = `d20 <b>${d20}</b> ${mod >= 0 ? "+" : "−"} ${Math.abs(mod)} = <strong>${d20 + mod}</strong>`;
        if (d20 === 20) { btn.classList.add("crit"); window.coinBurst(btn); }
        if (d20 === 1) btn.classList.add("fumble");
        busy = false;
      }, 70);
    });
  });
})();

/* Round 3: pílula das abas, gaivotas, ondas ao clicar, rastro das barras, botões − / + */
(() => {
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sel = $(".tab-selector");
  if (sel) {
    const ind = Object.assign(document.createElement("span"), { className: "tab-indicator" });
    sel.prepend(ind);
    const place = () => {
      const a = sel.querySelector(".tab-btn.active");
      if (a) { ind.style.left = a.offsetLeft + "px"; ind.style.width = a.offsetWidth + "px"; }
    };
    sel.addEventListener("click", () => requestAnimationFrame(place));
    addEventListener("resize", place);
    if (document.fonts) document.fonts.ready.then(place);
    place();
  }

  const sky = $(".sky-layer");
  if (sky && !reduce) {
    for (let i = 0; i < 3; i++) {
      const g = document.createElement("i");
      g.className = "gull";
      g.style.cssText = `top:${12 + i * 11}%;animation-delay:${-i * 9}s,${-i * 0.17}s;animation-duration:${26 + i * 7}s,.6s`;
      sky.append(g);
    }
  }

  if (!reduce) {
    document.addEventListener("pointerdown", (e) => {
      const r = document.createElement("i");
      r.className = "ripple";
      r.style.left = e.clientX + "px";
      r.style.top = e.clientY + "px";
      document.body.append(r);
      setTimeout(() => r.remove(), 800);
    });
  }

  const shower = (x, y, n = 16) => {
    for (let i = 0; i < n; i++) {
      const c = Object.assign(document.createElement("i"), { className: "shower-coin", textContent: "฿" });
      c.style.left = x + "px";
      c.style.top = y + "px";
      c.style.setProperty("--dx", (Math.random() - 0.5) * 240 + "px");
      c.style.setProperty("--up", -(60 + Math.random() * 90) + "px");
      c.style.animationDelay = Math.random() * 0.15 + "s";
      document.body.append(c);
      setTimeout(() => c.remove(), 1500);
    }
  };
  const save = $("#btnSaveSheet");
  if (save && !reduce) {
    save.addEventListener("click", () => {
      const r = save.getBoundingClientRect();
      shower(r.left + r.width / 2, r.top + r.height / 2);
    });
  }

  ["#hpBarFill", "#staminaBarFill"].forEach((s) => {
    const f = $(s);
    if (!f) return;
    new MutationObserver(() => f.parentElement.style.setProperty("--ghost", f.style.width))
      .observe(f, { attributes: true, attributeFilter: ["style"] });
  });

  const say12 = () => window.toast(`Você já gastou os ${PONTOS_DE_ATRIBUTO} pontos de atributo.`);
  document.querySelectorAll(".attr-control").forEach((box) => {
    const input = box.querySelector("input");
    [["−", -1, "Diminuir"], ["+", 1, "Aumentar"]].forEach(([label, d, aria]) => {
      const b = Object.assign(document.createElement("button"), { type: "button", className: "step", textContent: label });
      b.setAttribute("aria-label", aria);
      b.addEventListener("click", () => {
        const spent = [...document.querySelectorAll(".attr-control input")].reduce((t, i) => t + (Number(i.value) || 0), 0);
        if (d > 0 && spent >= PONTOS_DE_ATRIBUTO) return say12();
        input.value = Math.min(4, Math.max(0, (Number(input.value) || 0) + d));
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.classList.remove("bump");
        void input.offsetWidth;
        input.classList.add("bump");
      });
      d < 0 ? box.prepend(b) : input.after(b);
    });
  });
})();

/* Abas de História / Aparência / Personalidade */
(() => {
  const card = document.querySelector("#loreCard");
  if (!card) return;
  const tabs = card.querySelector(".lore-tabs"), ind = card.querySelector(".lore-ind"), count = card.querySelector("#loreCount");
  const place = () => {
    const a = tabs.querySelector(".active");
    if (a && a.offsetWidth) { ind.style.left = a.offsetLeft + "px"; ind.style.width = a.offsetWidth + "px"; }
  };
  const update = () => {
    const t = card.querySelector(".lore-pane.active textarea");
    count.textContent = `${t.value.length}/${t.maxLength} caracteres`;
  };
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lore]");
    if (!b) return;
    tabs.querySelectorAll(".lore-tab").forEach((x) => x.classList.toggle("active", x === b));
    card.querySelectorAll(".lore-pane").forEach((p) => p.classList.toggle("active", p.dataset.pane === b.dataset.lore));
    place();
    update();
  });
  card.addEventListener("input", update);
  document.addEventListener("click", () => setTimeout(() => { place(); update(); }, 0));
  document.addEventListener("change", () => setTimeout(update, 0));
  addEventListener("resize", place);
  if (document.fonts) document.fonts.ready.then(place);
  document.addEventListener("DOMContentLoaded", () => { place(); update(); });
})();

/* Round 6: leme nos títulos, cards que surgem ao rolar, corda de progresso e parallax */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".sheet-card .card-header h3").forEach((h) => {
    const t = h.firstChild;
    if (!t || t.nodeType !== 3) return;
    const clean = t.textContent.replace(/^\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*/u, "");
    if (clean !== t.textContent) {
      t.textContent = clean;
      h.prepend(Object.assign(document.createElement("i"), { className: "h-mark" }));
    }
  });

  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("in");
        else if (!e.target.offsetParent) e.target.classList.remove("in"); /* aba escondida: anima de novo ao voltar */
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".sheet-card").forEach((el, i) => {
      el.classList.add("pre");
      el.style.setProperty("--d", (i % 4) * 70 + "ms");
      io.observe(el);
    });
  }

  const bar = Object.assign(document.createElement("div"), { className: "rope-progress" });
  document.body.append(bar);
  const hero = document.querySelector("#heroBanner");
  let busy = false;
  addEventListener("scroll", () => {
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty("--p", max > 0 ? scrollY / max : 0);
      if (hero && !reduce && scrollY < 700) hero.style.setProperty("--sy", scrollY);
      busy = false;
    });
  }, { passive: true });
})();

/* Abas da ficha + bloqueio de Fruta do Diabo e Haki (controlado por config.js) */
(() => {
  const nav = document.querySelector(".sheet-tabs");
  if (!nav) return;
  const ind = nav.querySelector(".sheet-tab-ind");
  const panes = [...document.querySelectorAll(".right-columns > [data-pane]")];
  const place = () => {
    const a = nav.querySelector(".active");
    if (a && a.offsetWidth) { ind.style.left = a.offsetLeft + "px"; ind.style.width = a.offsetWidth + "px"; }
  };
  const show = (id) => {
    nav.querySelectorAll(".sheet-tab").forEach((b) => {
      const on = b.dataset.pane === id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
    });
    panes.forEach((p) => p.classList.toggle("is-active", p.dataset.pane === id));
    place();
  };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest(".sheet-tab");
    if (b) show(b.dataset.pane);
  });
  show("ident");
  addEventListener("resize", place);
  if (document.fonts) document.fonts.ready.then(place);
  document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => requestAnimationFrame(place)));

  const fruitOpen = typeof LIBERAR_FRUTA_DO_DIABO !== "undefined" && LIBERAR_FRUTA_DO_DIABO;
  const hakiOpen = typeof LIBERAR_HAKI !== "undefined" && LIBERAR_HAKI;
  ["devilFruitName", "devilFruitType", "devilFruitTech"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.disabled = !fruitOpen;
  });
  document.querySelector('[data-lock="fruit"]').hidden = fruitOpen;
  document.querySelector('[data-lock="haki"]').hidden = hakiOpen;
  if (hakiOpen) {
    const n = document.querySelector(".haki-notice"), b = document.querySelector(".haki-status-badge");
    if (n) n.textContent = "✨ O Mestre despertou o seu Haki.";
    if (b) b.innerHTML = "Status: <strong>Liberado</strong>";
  }
  nav.querySelector('[data-pane="powers"]').classList.toggle("locked", !fruitOpen && !hakiOpen);
})();

/* Título do card de atributos acompanha o total configurado */
document.querySelectorAll(".pts-total").forEach((el) => (el.textContent = PONTOS_DE_ATRIBUTO));


/* Cargo: até 2 opções (o resto do código continua usando charRole.value) */
(() => {
  const box = document.getElementById("charRole");
  if (!box) return;
  const ROLES = ["Capitão", "Imediato", "Espadachim", "Franco-Atirador", "Cozinheiro", "Médico", "Navegador", "Carpinteiro", "Músico", "Arqueólogo"];
  const MAX = 2;
  let sel = [];
  const draw = () => {
    box.innerHTML = ROLES.map((r) => `<button type="button" class="role-chip${sel.includes(r) ? " on" : ""}" aria-pressed="${sel.includes(r)}" data-r="${r}">${r}</button>`).join("");
  };
  Object.defineProperty(box, "value", {
    get: () => sel.join(" / "),
    set: (v) => {
      sel = String(v || "").split("/").map((r) => r.trim()).filter((r) => ROLES.includes(r)).slice(0, MAX);
      draw();
    }
  });
  box.addEventListener("click", (e) => {
    const b = e.target.closest(".role-chip");
    if (!b) return;
    const r = b.dataset.r;
    if (sel.includes(r)) {
      if (sel.length === 1) return window.toast("Escolha pelo menos 1 cargo.");
      sel = sel.filter((x) => x !== r);
    } else {
      if (sel.length >= MAX) return window.toast(`Você pode escolher até ${MAX} cargos. Desmarque um primeiro.`);
      sel.push(r);
    }
    draw();
    box.dispatchEvent(new Event("input", { bubbles: true }));
  });
  box.value = "Capitão";
})();