/* polish.js — pequenos refinamentos de interação. Carregar DEPOIS dos outros scripts. */
(() => {
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Barra do personagem compacta ao rolar + botão de voltar ao topo */
  const bar = $(".character-bar");
  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Voltar ao topo");
  toTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#c79a4a" stroke-width="1.5" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7Z" fill="#c79a4a" fill-opacity=".25"/></svg>';
  document.body.append(toTop);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (bar) bar.classList.toggle("compact", scrollY > 360);
      toTop.classList.toggle("show", scrollY > 700);
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  /* Abas da ficha: mostra que há mais abas escondidas e centraliza a ativa */
  const nav = $(".sheet-tabs");
  if (nav) {
    const update = () => {
      nav.classList.toggle("more-r", nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4);
      nav.classList.toggle("more-l", nav.scrollLeft > 4);
    };
    nav.addEventListener("scroll", update, { passive: true });
    nav.addEventListener("click", (e) => {
      const b = e.target.closest(".sheet-tab");
      if (b) b.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
      setTimeout(update, 450);
    });
    addEventListener("resize", update);
    if (document.fonts) document.fonts.ready.then(update);
    update();
  }

  /* Perícias: clicar na descrição abre ou fecha o texto completo */
  document.addEventListener("click", (e) => {
    const p = e.target.closest(".skill-card p");
    if (p) p.classList.toggle("open");
  });
})();