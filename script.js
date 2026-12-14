const esc = (v) => String(v).replace(/[&<>"']/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

/* ==========================================================================
   SEÇÃO 1: VARIÁVEIS GLOBAIS & CONFIGURAÇÃO DO ÁUDIO DE MOEDA
   ========================================================================== */
let characters = [];
let activeCharId = null;
let currentRollContext = { label: "Teste d20", attrVal: 0 };

let masterEnemies = [];

const coinAudio = new Audio("freesound_community-money-pickup-2-89563.mp3");
coinAudio.volume = 0.8;
let audioUnlocked = false;

function playCoinSound() {
  try {
    coinAudio.currentTime = 0;
    const playPromise = coinAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.log("Áudio aguardando interação do usuário.", error);
      });
    }
  } catch (e) {
    console.log("Erro ao reproduzir áudio:", e);
  }
}

document.addEventListener("click", () => {
  if (!audioUnlocked) {
    coinAudio.play().then(() => {
      coinAudio.pause();
      coinAudio.currentTime = 0;
      audioUnlocked = true;
    }).catch(() => {});
  }
}, { once: true });

/* ==========================================================================
   SEÇÃO 2: REGRAS DO SISTEMA d20 E CRIAÇÃO LIMPA DE PERSONAGENS
   ========================================================================== */
function getAttributeModifier(val) {
  const n = Number(val) || 0;
  if (n <= 1) return -1;
  if (n === 2) return 0;
  if (n === 3) return 1;
  return 2;
}

const ATTR_NAMES = {
  FOR: "Força",
  AGI: "Agilidade",
  AST: "Astúcia",
  VON: "Vontade"
};

function createDefaultCharacter(id = "char_" + Math.random().toString(36).substring(2, 9)) {
  return {
    id,
    name: "",
    alias: "",
    style: "",
    role: "Capitão",
    dream: "",
    race: "",
    bounty: 0,
    avatarUrl: "",
    hpCurrent: 8,
    hpMax: 8,
    staminaCurrent: 4,
    staminaMax: 4,
    attributes: { FOR: 0, AGI: 0, AST: 0, VON: 0 },
    devilFruit: {
      name: "",
      type: "Paramecia",
      tech: ""
    },
    weaponPrimary: "",
    story: "",
    appearance: "",
    personality: "",
    inventory: []
  };
}

/* ==========================================================================
   SEÇÃO 3: BANNER DINÂMICO
   ========================================================================== */
function generateBannerStars() {
  const container = document.getElementById("starsContainer");
  if (!container) return;
  container.innerHTML = "";
  for (let i = 0; i < 55; i++) {
    const star = document.createElement("div");
    star.className = "star";
    const size = Math.random() * 2.5 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 62}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    container.appendChild(star);
  }
}

function updateDynamicBanner() {
  const banner = document.getElementById("heroBanner");
  const timeBadge = document.getElementById("timeBadge");
  const hour = new Date().getHours();

  banner.classList.remove("morning", "afternoon", "night");

  if (hour >= 6 && hour < 17) {
    banner.classList.add("morning");
    timeBadge.textContent = "☀️ Manhã nos Mares";
  } else if (hour >= 17 && hour < 19) {
    banner.classList.add("afternoon");
    timeBadge.textContent = "🌅 Pôr do Sol";
  } else {
    banner.classList.add("night");
    timeBadge.textContent = "🌙 Noite Estrelada";
  }
}

/* ==========================================================================
   SEÇÃO 4: PERSISTÊNCIA DE DADOS (LOCALSTORAGE)
   ========================================================================== */
function loadLocalCharacters() {
  const raw = localStorage.getItem("onepiece_d20_chars");
  characters = raw ? JSON.parse(raw) : [];

  const rawEnemies = localStorage.getItem("onepiece_d20_enemies");
  if (rawEnemies) {
    masterEnemies = JSON.parse(rawEnemies);
  }

  if (characters.length === 0) {
    const first = createDefaultCharacter();
    characters.push(first);
    activeCharId = first.id;
    saveLocalCharacters();
  } else {
    activeCharId = characters[0].id;
  }

  renderCharacterSelector();
  renderActiveCharacter();
  renderMasterEnemies();
}

function saveLocalCharacters() {
  localStorage.setItem("onepiece_d20_chars", JSON.stringify(characters));
  localStorage.setItem("onepiece_d20_enemies", JSON.stringify(masterEnemies));
  const statusEl = document.getElementById("saveStatus");
  if (statusEl) {
    statusEl.textContent = "Salvo com Sucesso ✓";
    setTimeout(() => { statusEl.textContent = "Pronto"; }, 2000);
  }
}

function deleteActiveCharacter() {
  if (characters.length <= 1) {
    alert("Você precisa manter pelo menos uma ficha na tripulação.");
    return;
  }
  if (!confirm("Excluir permanentemente este personagem?")) return;

  characters = characters.filter((c) => c.id !== activeCharId);
  activeCharId = characters[0].id;
  saveLocalCharacters();
  renderCharacterSelector();
  renderActiveCharacter();
}

function getActiveChar() {
  return characters.find((c) => c.id === activeCharId);
}

/* ==========================================================================
   SEÇÃO 5: RENDERIZAÇÃO DA INTERFACE DO JOGADOR
   ========================================================================== */
function renderCharacterSelector() {
  const select = document.getElementById("characterSelect");
  if (!select) return;
  select.innerHTML = characters
    .map((c) => `<option value="${c.id}" ${c.id === activeCharId ? "selected" : ""}>${esc(c.name || "Novo Pirata")} (${c.role})</option>`)
    .join("");
}

function renderActiveCharacter() {
  const c = getActiveChar();
  if (!c) return;

  document.getElementById("charName").value = c.name || "";
  document.getElementById("charAlias").value = c.alias || "";
  document.getElementById("charStyle").value = c.style || "";
  document.getElementById("charRole").value = c.role || "Capitão";
  document.getElementById("charDream").value = c.dream || "";
  document.getElementById("charRace").value = c.race || "";
  document.getElementById("charBounty").value = c.bounty || 0;

  document.getElementById("attrFOR").value = c.attributes.FOR;
  document.getElementById("attrAGI").value = c.attributes.AGI;
  document.getElementById("attrAST").value = c.attributes.AST;
  document.getElementById("attrVON").value = c.attributes.VON;

  const modFOR = getAttributeModifier(c.attributes.FOR);
  const modAGI = getAttributeModifier(c.attributes.AGI);
  const modAST = getAttributeModifier(c.attributes.AST);
  const modVON = getAttributeModifier(c.attributes.VON);

  document.getElementById("modFOR").textContent = `Mod: ${modFOR >= 0 ? "+" + modFOR : modFOR}`;
  document.getElementById("modAGI").textContent = `Mod: ${modAGI >= 0 ? "+" + modAGI : modAGI}`;
  document.getElementById("modAST").textContent = `Mod: ${modAST >= 0 ? "+" + modAST : modAST}`;
  document.getElementById("modVON").textContent = `Mod: ${modVON >= 0 ? "+" + modVON : modVON}`;

  c.hpMax = 10 + (modFOR * 2);
  document.getElementById("hpMaxDisplay").textContent = c.hpMax;
  if (c.hpCurrent === undefined) c.hpCurrent = c.hpMax;
  document.getElementById("hpCurrent").value = c.hpCurrent;

  const caVal = 10 + modAGI;
  document.getElementById("caDisplay").textContent = caVal;

  c.staminaMax = 6 + (modVON * 2);
  document.getElementById("staminaMaxDisplay").textContent = c.staminaMax;
  if (c.staminaCurrent === undefined) c.staminaCurrent = c.staminaMax;
  document.getElementById("staminaCurrent").value = c.staminaCurrent;

  updateVitalBars(c);
  updateAttrCounter(c);

  document.getElementById("devilFruitName").value = c.devilFruit.name || "";
  document.getElementById("devilFruitType").value = c.devilFruit.type || "Paramecia";
  document.getElementById("devilFruitTech").value = c.devilFruit.tech || "";

  document.getElementById("weaponPrimary").value = c.weaponPrimary || "";
  document.getElementById("charStory").value = c.story || "";
  document.getElementById("charAppearance").value = c.appearance || "";
  document.getElementById("charPersonality").value = c.personality || "";

  updateWantedPoster(c);
  renderInventoryList(c);
}

function updateAttrCounter(c) {
  const total = Number(c.attributes.FOR) + Number(c.attributes.AGI) + Number(c.attributes.AST) + Number(c.attributes.VON);
  const counter = document.getElementById("attrPointsCounter");
  counter.textContent = `Gastos: ${total}/${PONTOS_DE_ATRIBUTO} Pts`;
  counter.style.color = total > PONTOS_DE_ATRIBUTO ? "#f87171" : total === PONTOS_DE_ATRIBUTO ? "var(--accent-emerald)" : "var(--accent-gold)";
}

function updateWantedPoster(c) {
  document.getElementById("posterNameDisplay").textContent = c.name || "NOVATO SEM NOME";
  document.getElementById("posterAliasDisplay").textContent = c.alias ? `"${c.alias}"` : "";
  document.getElementById("posterBountyDisplay").textContent = Number(c.bounty || 0).toLocaleString("pt-BR");

  const avatarImg = document.getElementById("posterAvatarImg");
  const defaultIcon = document.getElementById("posterDefaultIcon");

  if (c.avatarUrl && c.avatarUrl.trim() !== "") {
    avatarImg.src = c.avatarUrl;
    avatarImg.classList.remove("hidden");
    if (defaultIcon) defaultIcon.classList.add("hidden");
  } else {
    avatarImg.src = "";
    avatarImg.classList.add("hidden");
    if (defaultIcon) defaultIcon.classList.remove("hidden");
  }
}

function updateVitalBars(c) {
  const hpPct = Math.min(100, Math.max(0, (c.hpCurrent / Math.max(1, c.hpMax)) * 100));
  const stPct = Math.min(100, Math.max(0, (c.staminaCurrent / Math.max(1, c.staminaMax)) * 100));
  document.getElementById("hpBarFill").style.width = `${hpPct}%`;
  document.getElementById("staminaBarFill").style.width = `${stPct}%`;
}

function renderInventoryList(c) {
  const ul = document.getElementById("inventoryList");
  ul.innerHTML = (c.inventory || [])
    .map(
      (item, idx) => `
      <li>
        <span>🎒 ${esc(item)}</span>
        <button type="button" class="btn-danger-outline" data-del-item="${idx}">✕</button>
      </li>
    `
    )
    .join("");
}

function syncFormToCharacter() {
  const c = getActiveChar();
  if (!c) return;

  c.name = document.getElementById("charName").value;
  c.alias = document.getElementById("charAlias").value;
  c.style = document.getElementById("charStyle").value;
  c.role = document.getElementById("charRole").value;
  c.dream = document.getElementById("charDream").value;
  c.race = document.getElementById("charRace").value.trim();
  c.bounty = Number(document.getElementById("charBounty").value);

  c.hpCurrent = Number(document.getElementById("hpCurrent").value);
  c.staminaCurrent = Number(document.getElementById("staminaCurrent").value);

  c.attributes.FOR = Number(document.getElementById("attrFOR").value);
  c.attributes.AGI = Number(document.getElementById("attrAGI").value);
  c.attributes.AST = Number(document.getElementById("attrAST").value);
  c.attributes.VON = Number(document.getElementById("attrVON").value);

  c.devilFruit.name = document.getElementById("devilFruitName").value;
  c.devilFruit.type = document.getElementById("devilFruitType").value;
  c.devilFruit.tech = document.getElementById("devilFruitTech").value;

  c.weaponPrimary = document.getElementById("weaponPrimary").value;
  c.story = document.getElementById("charStory").value;
  c.appearance = document.getElementById("charAppearance").value;
  c.personality = document.getElementById("charPersonality").value;

  refreshDerived(c);
}

/* ==========================================================================
   SEÇÃO 6: GERENCIAMENTO DE INIMIGOS E BESTIÁRIO DO MESTRE
   ========================================================================== */
function renderMasterEnemies() {
  const container = document.getElementById("enemiesListContainer");
  if (!container) return;

  container.innerHTML = `
    <div class="enemies-grid">
      ${masterEnemies.map(en => `
        <div class="enemy-card">
          <div class="enemy-top">
            <div>
              <h5>${esc(en.name)}</h5>
              <span class="enemy-type-badge">${esc(en.type)}</span>
            </div>
            <button type="button" class="btn-danger-outline" data-del-enemy="${en.id}" title="Excluir Inimigo">✕</button>
          </div>
          <div class="enemy-stats">
            <div><span>❤️ PV</span><strong>${en.hp}</strong></div>
            <div><span>🛡️ CA</span><strong>${en.ca}</strong></div>
            <div><span>⚔️ Mod</span><strong>${en.mod >= 0 ? "+" + en.mod : en.mod}</strong></div>
          </div>
          <div class="enemy-tech">
            <small><strong>Técnica/Ataque:</strong> ${esc(en.tech)}</small>
          </div>
          <div class="enemy-footer-actions">
            <button type="button" class="btn-mini" data-roll-enemy="${en.id}">🪙 Rolar Ataque (d20+${en.mod})</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function addCustomEnemy() {
  const name = document.getElementById("enName").value.trim();
  if (!name) {
    alert("Insira o nome do inimigo.");
    return;
  }
  const type = document.getElementById("enType").value.trim() || "Inimigo Comum";
  const hp = Number(document.getElementById("enHP").value) || 20;
  const ca = Number(document.getElementById("enCA").value) || 12;
  const mod = Number(document.getElementById("enMod").value) || 3;
  const tech = document.getElementById("enTech").value.trim() || "Ataque Básico (1d6)";

  const newEnemy = {
    id: "en_" + Math.random().toString(36).substring(2, 7),
    name,
    type,
    hp,
    ca,
    mod,
    tech
  };

  masterEnemies.push(newEnemy);
  saveLocalCharacters();
  renderMasterEnemies();

  document.getElementById("enName").value = "";
  document.getElementById("enType").value = "";
  document.getElementById("enemyFormContainer").classList.add("hidden");
}

function deleteMasterEnemy(id) {
  if (!confirm("Remover este inimigo do Bestiário?")) return;
  masterEnemies = masterEnemies.filter(e => e.id !== id);
  saveLocalCharacters();
  renderMasterEnemies();
}

function rollEnemyAttack(id) {
  const en = masterEnemies.find(e => e.id === id);
  if (!en) return;
  playCoinSound();

  const d20 = Math.floor(Math.random() * 20) + 1;
  const total = d20 + en.mod;

  const arena = document.getElementById("diceArena");
  arena.innerHTML = `
    <div class="berry-die ${d20 === 20 ? "crit" : d20 >= 10 ? "success" : ""}">
      <span class="coin-symbol">d20</span>
      <span class="coin-number">${d20}</span>
    </div>
  `;

  const summary = document.getElementById("rollSummary");
  summary.innerHTML = `
    <p>Ataque de <strong>${esc(en.name)}</strong>: 1d20 (${d20}) + Mod (${en.mod >= 0 ? "+" + en.mod : en.mod}) = <strong>${total}</strong></p>
    <p style="margin-top:0.4rem; color: var(--accent-cyan); font-weight:700;">
      Ataque / Técnica: ${esc(en.tech)} ${d20 === 20 ? "⭐ [ACERTO CRÍTICO!]" : ""}
    </p>
  `;
  document.getElementById("diceModal").classList.remove("hidden");
}

/* ==========================================================================
   SEÇÃO 7: ROLAGEM DE DADOS DO JOGADOR (SEM MENSAGEM DE SUCESSO/FALHA)
   ========================================================================== */
function openDiceRoller(label, attrKey) {
  const c = getActiveChar();
  const attrVal = Number(c.attributes[attrKey]) || 2;
  const mod = getAttributeModifier(attrVal);
  currentRollContext = { label, attrKey, attrVal, mod };

  document.getElementById("rollTitle").textContent = `${label} (Atributo: ${attrVal} | Mod: ${mod >= 0 ? "+" + mod : mod})`;
  document.getElementById("rollSkillName").value = "";
  document.getElementById("rollProficient").value = "0";
  document.getElementById("diceModal").classList.remove("hidden");
  executeDiceRoll();
}

function executeDiceRoll() {
  playCoinSound();

  const skillName = document.getElementById("rollSkillName").value.trim();
  const profBonus = Number(document.getElementById("rollProficient").value) || 0;
  const mod = currentRollContext.mod;

  const rollResult = Math.floor(Math.random() * 20) + 1;
  const total = rollResult + mod + profBonus;

  const arena = document.getElementById("diceArena");
  arena.innerHTML = `
    <div class="berry-die ${rollResult === 20 ? "crit" : rollResult >= 10 ? "success" : ""}">
      <span class="coin-symbol">d20</span>
      <span class="coin-number">${rollResult}</span>
    </div>
  `;

  const skillLabelText = skillName ? ` em <strong>${esc(skillName)}</strong>` : "";
  const summary = document.getElementById("rollSummary");
  summary.innerHTML = `
    <p>${currentRollContext.label}${skillLabelText}: 1d20 (${rollResult}) + Mod (${mod >= 0 ? "+" + mod : mod}) + Prof (${profBonus}) = <strong>Resultado Total: ${total}</strong></p>
    <p style="margin-top:0.4rem; color: var(--accent-gold); font-weight:600; font-size: 0.85rem;">
      ✨ Aguarde o Mestre informar a CD para saber se passou! ${rollResult === 20 ? " ⭐ [20 NATURAL - CRÍTICO!]" : rollResult === 1 ? " 💀 [1 NATURAL - FALHA CRÍTICA!]" : ""}
    </p>
  `;
}

/* ==========================================================================
   SEÇÃO 8: INICIALIZAÇÃO E OUVINTES DE EVENTOS (EVENT LISTENERS)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  generateBannerStars();
  updateDynamicBanner();
  loadLocalCharacters();

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      const tabId = btn.dataset.tab;
      if (tabId === "player") {
        document.getElementById("tabPlayerSection").classList.add("active");
      } else {
        document.getElementById("tabMasterSection").classList.add("active");
      }
    });
  });

  const fileInput = document.getElementById("charAvatarFile");
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    resizeImageFile(file)
      .then((dataUrl) => {
        const c = getActiveChar();
        c.avatarUrl = dataUrl;
        renderActiveCharacter();
        saveLocalCharacters();
      })
      .catch(() => window.toast("Não foi possível ler essa imagem."));
    e.target.value = "";
  });

  document.getElementById("characterSelect").addEventListener("change", (e) => {
    activeCharId = e.target.value;
    renderActiveCharacter();
  });

  document.getElementById("btnNewCharacter").addEventListener("click", () => {
    const newChar = createDefaultCharacter();
    characters.push(newChar);
    activeCharId = newChar.id;
    saveLocalCharacters();
    renderCharacterSelector();
    renderActiveCharacter();
  });

  document.getElementById("btnDeleteCharacter").addEventListener("click", deleteActiveCharacter);
  document.getElementById("btnSaveSheet").addEventListener("click", () => {
    syncFormToCharacter();
    saveLocalCharacters();
  });

  document.querySelector(".tab-content.active").addEventListener("input", syncFormToCharacter);

  document.querySelectorAll(".quick-adjust button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = getActiveChar();
      const target = btn.dataset.target;
      const delta = Number(btn.dataset.delta);

      if (target === "hp") {
        c.hpCurrent = Math.min(c.hpMax, Math.max(0, c.hpCurrent + delta));
      } else {
        c.staminaCurrent = Math.min(c.staminaMax, Math.max(0, c.staminaCurrent + delta));
      }
      renderActiveCharacter();
      saveLocalCharacters();
    });
  });

  document.getElementById("btnRest").addEventListener("click", () => {
    const c = getActiveChar();
    c.hpCurrent = c.hpMax;
    c.staminaCurrent = c.staminaMax;
    renderActiveCharacter();
    saveLocalCharacters();
  });

  document.querySelectorAll("[data-roll-attr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const attr = btn.dataset.rollAttr;
      openDiceRoller(`Teste de ${ATTR_NAMES[attr]}`, attr);
    });
  });

  document.getElementById("btnToggleEnemyForm").addEventListener("click", () => {
    const box = document.getElementById("enemyFormContainer");
    box.classList.toggle("hidden");
  });

  document.getElementById("btnCancelEnemy").addEventListener("click", () => {
    document.getElementById("enemyFormContainer").classList.add("hidden");
  });

  document.getElementById("btnSaveEnemy").addEventListener("click", addCustomEnemy);

  document.getElementById("enemiesListContainer").addEventListener("click", (e) => {
    const delId = e.target.dataset.delEnemy;
    const rollId = e.target.dataset.rollEnemy;
    if (delId) {
      deleteMasterEnemy(delId);
    } else if (rollId) {
      rollEnemyAttack(rollId);
    }
  });

  document.getElementById("btnMasterRoll").addEventListener("click", () => {
    playCoinSound();
    const mod = Number(document.getElementById("masterModInput").value) || 0;
    const d20 = Math.floor(Math.random() * 20) + 1;
    const total = d20 + mod;

    const resBox = document.getElementById("masterRollResult");
    resBox.innerHTML = `Rolagem do Mestre: 1d20 (${d20}) + Mod (${mod}) = <strong>Total: ${total}</strong>`;
  });

  document.getElementById("btnAddItem").addEventListener("click", () => {
    const input = document.getElementById("newItemName");
    const val = input.value.trim();
    if (!val) return;
    const c = getActiveChar();
    if (!c.inventory) c.inventory = [];
    c.inventory.push(val);
    input.value = "";
    renderInventoryList(c);
    saveLocalCharacters();
  });

  document.getElementById("inventoryList").addEventListener("click", (e) => {
    const idx = e.target.dataset.delItem;
    if (idx !== undefined) {
      const c = getActiveChar();
      c.inventory.splice(Number(idx), 1);
      renderInventoryList(c);
      saveLocalCharacters();
    }
  });

  document.getElementById("btnCloseDiceModal").addEventListener("click", () => {
    document.getElementById("diceModal").classList.add("hidden");
  });
  document.getElementById("btnReroll").addEventListener("click", executeDiceRoll);
  document.getElementById("rollSkillName").addEventListener("input", executeDiceRoll);
  document.getElementById("rollProficient").addEventListener("change", executeDiceRoll);
});

/* Atualiza só os valores calculados, sem reescrever os campos enquanto o jogador digita */
function refreshDerived(c) {
  const m = (k) => getAttributeModifier(c.attributes[k]);
  ["FOR", "AGI", "AST", "VON"].forEach((k) => {
    document.getElementById("mod" + k).textContent = `Mod: ${m(k) >= 0 ? "+" + m(k) : m(k)}`;
  });
  const wasHpFull = c.hpCurrent >= c.hpMax, wasStFull = c.staminaCurrent >= c.staminaMax;
  c.hpMax = 10 + m("FOR") * 2;
  c.staminaMax = 6 + m("VON") * 2;
  if (wasHpFull) c.hpCurrent = c.hpMax;
  if (wasStFull) c.staminaCurrent = c.staminaMax;
  c.hpCurrent = Math.min(c.hpCurrent || 0, c.hpMax);
  c.staminaCurrent = Math.min(c.staminaCurrent || 0, c.staminaMax);
  document.getElementById("hpMaxDisplay").textContent = c.hpMax;
  document.getElementById("staminaMaxDisplay").textContent = c.staminaMax;
  document.getElementById("caDisplay").textContent = 10 + m("AGI");
  updateVitalBars(c);
  updateAttrCounter(c);
  updateWantedPoster(c);
  const opt = document.querySelector(`#characterSelect option[value="${c.id}"]`);
  if (opt) opt.textContent = `${c.name || "Novo Pirata"} (${c.role})`;
}


/* Reduz a foto (máx. 600px, JPEG) para caber no armazenamento do navegador */
function resizeImageFile(file, max = 600, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width * k);
      cv.height = Math.round(img.height * k);
      const g = cv.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, cv.width, cv.height);
      g.drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      resolve(cv.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("imagem inválida")); };
    img.src = url;
  });
}