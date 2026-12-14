/* Trilhas: o jogador escolhe 1 trilha sem poderes sobrenaturais (Haki e Akuma no Mi removidos) */
(() => {
  const host = document.getElementById("trailsHost");
  if (!host) return;

  /* id | nome | atributo | descrição | níveis (use "Rótulo::texto" para nomear um nível) */
  const RAW = `
# Trilhas Focadas em Combate e Estilo
lamina|Lâminas e Precisão|Agilidade ou Força|Foco em cortes rápidos, aparar golpes, estocadas e duelo corpo a corpo.|Guarda de Lâmina::Uma vez por rodada, como reação ao ser atacado corpo a corpo, ganha +2 na Defesa contra aquele golpe. Se o ataque errar, você pode fazer um contra-ataque imediato.|Corte de Pressão::Lança rajadas de ar cortante com alcance de até 9 metros, causando o dano base da arma + 1d4 cortante. Além disso, seus golpes corpo a corpo ignoram 2 pontos de redução de dano ou escudos.|Sequência Letal::Ao usar a ação de ataque, pode realizar 1 ataque extra (com -2 no acerto) ou trocar o dano extra de um acerto para causar Sangramento (1d4 de dano por turno) ou tentar Desarmar o alvo (teste oposto com +2).|Postura Suprema::Aumenta o dado de dano da sua lâmina em 1 passo (ex.: 1d8 vira 1d10, 1d10 vira 1d12) e recebe +2 em todos os testes de ataque e defesa enquanto empunhar uma arma de lâmina.
impacto|Impacto Bruto e Demolição|Força|Foco em armas pesadas, agarrões, quebrar barreiras e empurrar inimigos.|Golpe Demolidor::Ao acertar um ataque corpo a corpo, pode empurrar o alvo até 3 metros para trás ou causar +1d6 de dano extra contra objetos, portas, escudos e coberturas.|Pele de Ferro::Sempre que sofrer dano físico, você reduz o dano recebido em um valor igual à sua Força (mínimo de 1 de dano sofrido).|Onda de Impacto::Uma vez por turno, pode golpear o chão ou girar a arma para atingir todos os inimigos a até 3 metros de você, causando dano da arma + 1d6 contundente (alvos testam Agilidade para metade do dano).|Força Colossal::Ganha +4 em testes de Força para agarrar, empurrar, levantar ou arremessar objetos gigantes (pedregulhos, canhões, mastros), que causam 3d8 de dano ao atingir um alvo.
mobilidade|Corpo a Corpo e Mobilidade|Agilidade|Foco em artes marciais, chutes/socos, acrobacias, esquiva e deslocamento rápido.|Punhos e Pés Ágeis::Seus ataques desarmados passam a causar 1d6 + Força ou Agilidade de dano contundente. Além disso, ganha +3 metros de deslocamento e +1 na Defesa.|Passo Aéreo::Ganha +3 em testes de Acrobacia/Atletismo para saltar ou escalar, pode correr sobre paredes/superfícies instáveis e recebe +2 em testes de Agilidade para evitar ataques em área.|Golpe de Choque::Ao acertar um ataque desarmado, pode gastar uma ação bônus para desferir um impacto interno que ignora armaduras e obriga o alvo a passar em um teste de Vontade/Força ou ficar Atordoado por 1 turno.|Velocidade Fantasma::Seu deslocamento dobra, você ganha +2 na Defesa (cumulativo com o Nível 1, totalizando +3) e pode realizar 1 ataque desarmado extra por turno sem penalidade.
tiro|Tiros, Arremessos e Precisão à Distância|Agilidade ou Astúcia|Foco em armas de fogo, arcos, estilingues, facas e projéteis especiais.|Olho de Águia::Ignora penalidades de longa distância e reduz em +2 a penalidade para acertar alvos atrás de cobertura parcial.|Munição Tática::Pode preparar até 3 munições especiais por descanso (Fumaça em área de 3m, Fogo +1d6, Impacto que empurra 3m, Rede que imobiliza ou Sonífero).|Cadência Rápida::Recarregar armas de fogo passa a ser ação livre (em vez de gastar ação principal) e você pode fazer 2 disparos/arremessos na mesma ação de ataque.|Tiro Impossível::Uma vez por turno, pode declarar um tiro mirado com +3 no teste de acerto que causa +2d6 de dano extra ou desarma/derruba um item das mãos do alvo a longa distância.
# Trilhas de Tática, Sobrevivência e Engenhocas
engenhoca|Engenhoca e Improviso|Astúcia|Foco em criar, adaptar, reparar e usar itens, explosivos, Dials e ferramentas.|Mãos Habilidosas::Usa qualquer arma ou ferramenta improvisada sem penalidade, ganha +2 em testes de Ofícios/Reparos e conserta itens quebrados em apenas 1 turno.|Oficina de Campo::Pode modificar até 2 armas ou equipamentos do grupo, concedendo +1 no acerto e no dano ou adicionando +1d4 de dano elemental (fogo, choque ou impacto).|Dispositivos Táticos::Cria até 2 engenhocas por cena (Granada de 3d6 de dano em área, Escudo Portátil de +2 na Defesa, Gancho Automático ou arma acoplada a um Dial).|Mestre Inventor::Seus dispositivos e modificações dobram o bônus (+2 no acerto/dano ou +1d8 elemental), e você ganha +4 em Astúcia para operar ou sabotar qualquer máquina, canhão ou navio.
campo|Leitura, Campo e Estratégia|Astúcia|Foco em observar o ambiente, ler rotas/clima, analisar inimigos e criar vantagens táticas.|Olhar Analítico::Ganha +3 em testes de Percepção, Investigação e Navegação, descobrindo pontos fracos de inimigos, armadilhas ocultas ou mudanças climáticas com facilidade.|Vantagem Ambiental::Usando uma ação bônus, analisa o terreno e concede +2 no acerto ou +2 na Defesa para si e para até 2 aliados até o próximo turno.|Antecipar Movimento::Ganha +3 na Iniciativa. Uma vez por rodada, pode gastar sua reação para dar +2 na Defesa a um aliado atacado ou permitir que ele se mova 3 metros fora de turno.|Mestre Tático::No início de cada combate, todos os aliados recebem +2 na Iniciativa e 1 rerrolagem gratuita de d20 durante a batalha.
lideranca|Presença e Liderança|Vontade ou Astúcia|Foco em intimidar, inspirar, manter a moral e sustentar o grupo sob pressão.|Voz Firme::Como ação bônus, inspira um aliado (concedendo +2 no próximo teste) ou intimida um inimigo (teste oposto de Vontade; se perder, o inimigo sofre -2 no próximo ataque).|Espírito Inabalável::Ganha +3 em testes de Vontade para resistir a medo, intimidação, exaustão, frio/calor extremos ou controle mental.|Segundo Fôlego::Uma vez por combate, usa sua ação bônus para motivar um aliado (ou a si mesmo), recuperando 1d8 + Vontade de Pontos de Vida e encerrando uma condição de medo ou atordoamento.|Aura de Comando::Todos os aliados a até 9 metros ganham +2 em testes de Vontade e Ataque. Além disso, uma vez por combate, quando um aliado cair a 0 PV, ele permanece de pé com 1 PV.
`;
  const groups = [];
  RAW.trim().split("\n").forEach((l) => {
    l = l.trim();
    if (!l) return;
    if (l[0] === "#") { groups.push({ title: l.slice(1).trim(), items: [] }); return; }
    const [id, name, attr, desc, ...lv] = l.split("|");
    groups[groups.length - 1].items.push({
      id, name, attr, desc, max: lv.length,
      levels: lv.map((t) => { const i = t.indexOf("::"); return i > 0 ? { label: t.slice(0, i), text: t.slice(i + 2) } : { label: "", text: t }; })
    });
  });
  const DEFS = (window.TRAIL_DEFS = groups.flatMap((g) => g.items));
  const open = () => true;

  host.innerHTML = groups.map((g) => `<h4 class="trail-group">${esc(g.title)}</h4><div class="trail-grid">${g.items.map((t) => `
    <article class="trail" data-id="${t.id}">
      <header>
        <div><strong>${esc(t.name)}</strong><span class="trail-attr">${esc(t.attr)}</span></div>
        <button type="button" class="trail-pick" data-id="${t.id}">Escolher trilha</button>
      </header>
      <div class="pips" role="group" aria-label="Nível de ${esc(t.name)}">${t.levels.map((_, i) => `<button type="button" class="pip" data-n="${i + 1}" aria-label="Nível ${i + 1}"></button>`).join("")}</div>
      <p class="trail-desc">${esc(t.desc)}</p>
      <ol class="trail-levels">${t.levels.map((l, i) => `<li data-n="${i + 1}"><b>${l.label ? esc(l.label) : "Nível " + (i + 1)}</b><span>${esc(l.text)}</span></li>`).join("")}</ol>
    </article>`).join("")}</div>`).join("");

  const counter = document.getElementById("trailsCount");
  const levelOf = (c, id) => Math.max(0, Math.min(DEFS.find((d) => d.id === id).max, Number((c.trails || {})[id]) || 0));
  const chosenId = (c) => DEFS.map((d) => d.id).find((id) => levelOf(c, id) > 0);
  /* nível máximo liberado pelo Mestre (config.js), de 1 a 4 */
  const cap = (id) => Math.min(DEFS.find((d) => d.id === id).max, Math.max(1, Math.min(4, Number(typeof NIVEL_MAXIMO_DE_TRILHA === "number" ? NIVEL_MAXIMO_DE_TRILHA : 1))));
  let key = "";
  function paint() {
    let c;
    try { c = getActiveChar(); } catch (e) { return; }
    if (!c) return;
    const chosen = chosenId(c);
    host.querySelectorAll(".trail").forEach((card) => {
      const id = card.dataset.id, lv = id === chosen ? levelOf(c, id) : 0, max = cap(id);
      card.classList.toggle("has", lv > 0);
      card.classList.toggle("other", !!chosen && id !== chosen);
      const btn = card.querySelector(".trail-pick");
      btn.textContent = id === chosen ? "✓ Trilha escolhida" : chosen ? "Trocar para esta" : "Escolher trilha";
      btn.classList.toggle("on", id === chosen);
      card.querySelectorAll(".pip").forEach((p) => {
        p.classList.toggle("on", +p.dataset.n <= lv);
        p.classList.toggle("cap", +p.dataset.n > max);
        p.title = +p.dataset.n > max ? "O Mestre libera este nível durante a campanha" : "";
      });
      card.querySelectorAll(".trail-levels li").forEach((li) => li.classList.toggle("on", +li.dataset.n <= lv));
    });
    if (counter) {
      const d = chosen && DEFS.find((x) => x.id === chosen);
      counter.textContent = d ? `${d.name}: nível ${levelOf(c, chosen)} (limite ${cap(chosen)})` : "Nenhuma trilha escolhida";
    }
    key = c.id + JSON.stringify(c.trails || {});
  }

  host.addEventListener("click", (e) => {
    const pick = e.target.closest(".trail-pick");
    if (pick) {
      const id = pick.dataset.id;
      if (!open(id)) return;
      const c = getActiveChar(), cur = chosenId(c);
      if (cur === id) return;
      if (cur && !confirm("Trocar de trilha? A trilha atual será perdida e a nova começa no nível 1.")) return;
      c.trails = { [id]: 1 };
      saveLocalCharacters();
      paint();
      toast(`Trilha escolhida: ${DEFS.find((d) => d.id === id).name}`);
      return;
    }
    const p = e.target.closest(".pip");
    if (!p) return;
    const id = p.closest(".trail").dataset.id, c = getActiveChar();
    if (chosenId(c) !== id || !open(id)) return;
    const n = +p.dataset.n;
    if (n > cap(id)) return toast("O Mestre libera os próximos níveis durante a campanha.");
    const cur = levelOf(c, id);
    c.trails[id] = cur === n ? Math.max(1, n - 1) : n; /* clicar no nível atual desce um, nunca abaixo de 1 */
    saveLocalCharacters();
    paint();
  });

  const refresh = () => setTimeout(() => {
    try { const c = getActiveChar(); if (c && key !== c.id + JSON.stringify(c.trails || {})) paint(); } catch (e) { /* ainda carregando */ }
  }, 0);
  ["click", "change"].forEach((ev) => document.addEventListener(ev, refresh));
  document.addEventListener("DOMContentLoaded", paint);
})();

/* Perícias: até 4 escolhidas por personagem, com bônus (+2 / +4) e integração com a rolagem */
(() => {
  const host = document.getElementById("skillsHost");
  if (!host) return;

  const MAX_SKILLS = 4;

  /* id | nome | attr | bonusBase | desc */
  const RAW_SKILLS = `
# Perícias de Força (FOR)
atletismo|Atletismo|FOR|2|Nadar contra correnteza forte (CD 14), escalar mastro/penhasco de 10m (CD 12), saltar até 4m de distância (CD 12) ou arrombar porta trancada (CD 15).
briga_agarrao|Briga / Agarrão|FOR|2|Imobilizar alvo em teste oposto (+2 no agarrão), quebrar cordas/amarras (CD 13) ou manter o equilíbrio em convés balançando em tempestade (CD 14).
resistencia_fisica|Resistência Física|FOR|2|Marchar ou remar por 8 horas sem exaustão (CD 13), carregar carga pesada além do normal (+50% de peso) ou reduzir em 2 o dano de impacto/cansaço físico.
# Perícias de Agilidade (AGI)
acrobacia|Acrobacia|AGI|2|Andar em cordas/beiradas estreitas (CD 12), reduzir dano de queda em 1d6 (CD 14) ou escapar de agarrão em teste oposto (+2).
furtividade|Furtividade|AGI|2|Mover-se sem som ou esconder-se em cobertura/sombra (teste oposto contra Percepção; +2 com boa cobertura).
pontaria_destreza|Pontaria / Destreza Manual|AGI|2|Arremessar gancho em alvo a até 15m (CD 13), desarmar armadilha simples (CD 14) ou abrir fechadura/fazer truque discreto com as mãos (CD 14).
pilotagem_timao|Pilotagem / Timão|AGI|2|Conduzir bote ou manobrar o navio entre recifes/correntes (CD 14) e ganhar +2 na Defesa do navio ou +3m de manobra na rodada.
# Perícias de Astúcia (AST)
navegacao_clima|Navegação e Clima|AST|2|Ler Log Pose/mapas, traçar rota segura (CD 12) ou prever tempestade com 1 hora de antecedência (CD 14), evitando penalidades de clima para o grupo.
medicina|Medicina|AST|2|Estabilizar aliado caído ou estancar sangramento (CD 12), curar 1d8 + AST de PV com Kit Médico (CD 14) ou identificar/tratar veneno e febre (CD 15).
oficios_reparos|Ofícios e Reparos|AST|2|Consertar 1d10 de estrutura no casco/vela ou arma quebrada (CD 13), operar Dials/engenhoques (CD 14) ou fabricar munição/carga básica.
percepcao_investigacao|Percepção e Investigação|AST|2|Avistar navio a 5 km com luneta (CD 12), notar emboscada antes do combate (CD 14) ou achar pista/passagem secreta (CD 15).
sobrevivencia|Sobrevivência|AST|2|Encontrar água potável ou alimento para o grupo em ilha hostil (CD 13), rastrear pegadas (CD 14) ou evitar ataque de fera selvagem (CD 13).
# Perícias de Vontade (VON)
intimidacao|Intimidação|VON|2|Assustar capangas ou interrogar prisioneiro (teste oposto de Vontade; falha impõe -2 no próximo teste ou recuo por 1 turno).
persuasao_labia|Persuasão e Labia|VON|2|Negociar desconto de 10% a 25% em portos (CD 13), convencer NPC ou sustentar mentira/blefe (CD 14).
firmeza_mental|Firmeza Mental|VON|2|Resistir a medo, pressão de interrogatório ou exaustão mental (CD 14), mantendo a ação sem penalidade.
lideranca_inspiracao|Liderança / Inspiração|VON|2|Em ação bônus, inspira aliados a até 9m para somarem +2 no próximo ataque ou teste de resistência (CD 13).
`;

  const groups = [];
  RAW_SKILLS.trim().split("\n").forEach((line) => {
    const l = line.trim();
    if (!l) return;
    if (l.startsWith("#")) {
      groups.push({ title: l.slice(1).trim(), items: [] });
      return;
    }
    const [id, name, attr, bonusBase, desc] = l.split("|");
    groups[groups.length - 1].items.push({
      id: id.trim(),
      name: name.trim(),
      attr: attr.trim(),
      bonusBase: Number(bonusBase) || 2,
      desc: desc.trim()
    });
  });

  const SKILL_DEFS = (window.SKILL_DEFS = groups.flatMap((g) => g.items));

  host.innerHTML = groups.map((g) => `
    <h4 class="trail-group">${esc(g.title)}</h4>
    <div class="skill-grid">
      ${g.items.map((s) => `
        <article class="skill-card" data-skill="${s.id}">
          <div class="skill-head">
            <div>
              <strong>${esc(s.name)}</strong>
              <span class="trail-attr">${esc(s.attr)}</span>
            </div>
            <button type="button" class="skill-toggle" data-toggle-skill="${s.id}">Escolher</button>
          </div>
          <p class="trail-desc">${esc(s.desc)}</p>
          <div class="skill-foot">
            <div class="skill-rank-group" role="group" aria-label="Grau de treino de ${esc(s.name)}">
              <button type="button" class="skill-rank" data-rank="2">+2 Treinado</button>
              <button type="button" class="skill-rank" data-rank="4">+4 Especialista</button>
            </div>
            <button type="button" class="btn-mini skill-roll" data-roll-skill="${s.id}">🪙 Rolar</button>
          </div>
        </article>
      `).join("")}
    </div>
  `).join("");

  function ensureSkillsMap(c) {
    if (!c.skills || typeof c.skills !== "object") c.skills = {};
    return c.skills;
  }

  function selectedList(c) {
    const map = ensureSkillsMap(c);
    return SKILL_DEFS
      .map((d) => ({ ...d, bonus: Number(map[d.id]) || 0 }))
      .filter((s) => s.bonus > 0);
  }

  function paintSkills() {
    let c;
    try { c = getActiveChar(); } catch (e) { return; }
    if (!c) return;

    const map = ensureSkillsMap(c);
    const picked = selectedList(c);

    host.querySelectorAll(".skill-card").forEach((card) => {
      const id = card.dataset.skill;
      const bonus = Number(map[id]) || 0;
      const isOn = bonus > 0;
      const atCap = !isOn && picked.length >= MAX_SKILLS;

      card.classList.toggle("on", isOn);
      card.classList.toggle("locked-cap", atCap);

      const btn = card.querySelector("[data-toggle-skill]");
      btn.textContent = isOn ? "✓ Escolhida" : atCap ? "Limite (4)" : "Escolher";
      btn.classList.toggle("on", isOn);
      btn.disabled = atCap;

      card.querySelectorAll(".skill-rank").forEach((rb) => {
        const rv = Number(rb.dataset.rank);
        rb.classList.toggle("on", isOn && bonus === rv);
        rb.disabled = !isOn;
      });
    });

    const counter = document.getElementById("skillsCount");
    if (counter) {
      counter.textContent = `Escolhidas: ${picked.length}/${MAX_SKILLS}`;
      counter.style.color = picked.length === MAX_SKILLS ? "var(--accent-emerald)" : "var(--accent-cyan)";
    }
  }

  const origOpen = window.openDiceRoller;
  if (typeof origOpen === "function") {
    window.openDiceRoller = function (label, attrKey, presetSkillName, presetSkillBonus) {
      origOpen.call(this, label, attrKey);
      const skillInput = document.getElementById("rollSkillName");
      const profSelect = document.getElementById("rollProficient");
      if (presetSkillName && skillInput) {
        skillInput.value = presetSkillName;
      }
      if (profSelect) {
        let opt = profSelect.querySelector('option[data-skill-opt="1"]');
        if (!opt) {
          opt = document.createElement("option");
          opt.dataset.skillOpt = "1";
          profSelect.appendChild(opt);
        }
        const b = Number(presetSkillBonus) || 0;
        if (b > 0) {
          opt.value = String(b);
          opt.textContent = `Perícia Treinada/Especialista (+${b})`;
          opt.hidden = false;
          profSelect.value = String(b);
        } else {
          opt.value = "0";
          opt.textContent = "";
          opt.hidden = true;
          if (profSelect.selectedOptions[0] === opt) profSelect.value = "0";
        }
      }
      if (typeof executeDiceRoll === "function") executeDiceRoll();
    };
  }

  host.addEventListener("click", (e) => {
    const c = getActiveChar();
    if (!c) return;
    const map = ensureSkillsMap(c);

    const toggleBtn = e.target.closest("[data-toggle-skill]");
    if (toggleBtn) {
      const id = toggleBtn.dataset.toggleSkill;
      const def = SKILL_DEFS.find((d) => d.id === id);
      if (!def) return;

      if (map[id]) {
        delete map[id];
        toast(`${def.name} removida das perícias.`);
      } else {
        if (selectedList(c).length >= MAX_SKILLS) {
          return toast(`Você só pode escolher até ${MAX_SKILLS} perícias.`);
        }
        map[id] = def.bonusBase;
        toast(`Perícia escolhida: ${def.name} (+${def.bonusBase})`);
      }
      saveLocalCharacters();
      paintSkills();
      return;
    }

    const rankBtn = e.target.closest(".skill-rank");
    if (rankBtn) {
      const id = rankBtn.closest(".skill-card").dataset.skill;
      if (!map[id]) return;
      map[id] = Number(rankBtn.dataset.rank) || 2;
      saveLocalCharacters();
      paintSkills();
      return;
    }

    const rollBtn = e.target.closest("[data-roll-skill]");
    if (rollBtn) {
      const id = rollBtn.dataset.rollSkill;
      const def = SKILL_DEFS.find((d) => d.id === id);
      if (!def) return;
      const bonus = Number(map[id]) || 0;
      const attrTitle = (window.ATTR_NAMES && window.ATTR_NAMES[def.attr]) || def.attr;
      if (typeof window.openDiceRoller === "function") {
        window.openDiceRoller(`Teste de ${attrTitle}`, def.attr, def.name, bonus);
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(paintSkills, 0);
  });
  ["click", "change"].forEach((ev) => {
    document.addEventListener(ev, () => setTimeout(paintSkills, 0));
  });
})();