// ============================================================
// KOSMOS — APP.JS
// ============================================================

// ===== STATE =====
let collection = JSON.parse(localStorage.getItem("kosmos_collection") || "[]");
let coins = parseInt(localStorage.getItem("kosmos_coins") || "0");
let currentFilter = "semua";
let currentRarityFilter = "semua";
let pendingCards = [];

// ===== SAVE =====
function saveCollection() {
  localStorage.setItem("kosmos_collection", JSON.stringify(collection));
}

function saveCoins() {
  localStorage.setItem("kosmos_coins", coins.toString());
}

function addCoin(amount) {
  coins += amount;
  saveCoins();
  updateCoinDisplay();
}

function spendCoins(amount) {
  if (coins < amount) return false;
  coins -= amount;
  saveCoins();
  updateCoinDisplay();
  return true;
}

function updateCoinDisplay() {
  document.querySelectorAll(".coin-display").forEach(el => {
    el.textContent = "🪙 " + coins;
  });
}

// ===== NAVIGATION =====
function navigate(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  document.querySelector("[data-page='" + page + "']").classList.add("active");

  if (page === "koleksi") renderCollection();
  if (page === "ensiklopedia") renderEncyclopedia();
  updateBadge();
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => navigate(btn.dataset.page));
});

// ===== STARFIELD CANVAS =====
function initStarfield() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < 250; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.2,
        alpha: Math.random(),
        speed: Math.random() * 0.005 + 0.002,
        twinkle: Math.random() * Math.PI * 2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.twinkle += s.speed;
      s.alpha = 0.3 + Math.abs(Math.sin(s.twinkle)) * 0.7;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + s.alpha + ")";
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();
  window.addEventListener("resize", () => { resize(); createStars(); });
}

// ===== MODAL (shared, works from all pages) =====
function openModal(item) {
  const rarityConf = RARITY_CONFIG[item.rarity];
  const catConf = CATEGORY_CONFIG[item.category];
  document.getElementById("modalBody").innerHTML =
    '<div class="modal-header" style="--modal-color:' + item.color + '">' +
      '<div class="modal-emoji">' + item.emoji + '</div>' +
      '<div class="modal-visual">' + item.visual + '</div>' +
      '<div class="modal-rarity" style="color:' + rarityConf.color + '">' +
        catConf.icon + ' ' + catConf.label + ' · ' + '★'.repeat(rarityConf.stars) + ' ' + rarityConf.label.toUpperCase() +
      '</div>' +
      '<h2 class="modal-name">' + item.name + '</h2>' +
      '<h4 class="modal-sub">' + item.subtitle + '</h4>' +
    '</div>' +
    '<div class="modal-content">' +
      '<p class="modal-description">' + item.description + '</p>' +
      '<div class="modal-facts">' +
        '<h4>💡 Fakta Menarik</h4>' +
        '<ul>' + item.facts.map(f => '<li>' + f + '</li>').join("") + '</ul>' +
      '</div>' +
    '</div>';
  document.getElementById("modalOverlay").classList.add("open");
}

document.getElementById("modalClose").addEventListener("click", () => {
  document.getElementById("modalOverlay").classList.remove("open");
});
document.getElementById("modalOverlay").addEventListener("click", e => {
  if (e.target === document.getElementById("modalOverlay")) {
    document.getElementById("modalOverlay").classList.remove("open");
  }
});

// ===== ENCYCLOPEDIA =====
function renderEncyclopedia() {
  const grid = document.getElementById("encyGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();

  let items = SPACE_DATA.filter(item => {
    const matchCat = currentFilter === "semua" || item.category === currentFilter;
    const matchSearch = !search ||
      item.name.toLowerCase().includes(search) ||
      item.subtitle.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-icon">🔭</div><p>Tidak ada hasil untuk pencarian ini.</p></div>';
    return;
  }

  items.forEach((item, idx) => {
    const rarityConf = RARITY_CONFIG[item.rarity];
    const catConf = CATEGORY_CONFIG[item.category];
    const card = document.createElement("div");
    card.className = "ency-card";
    card.style.setProperty("--card-color", item.color);
    card.style.setProperty("--card-glow", rarityConf.glow);
    card.style.animationDelay = (idx * 0.06) + "s";
    card.innerHTML =
      '<div class="ency-card-top">' +
        '<span class="ency-cat-badge" style="color:' + rarityConf.color + '">' + catConf.icon + ' ' + catConf.label + '</span>' +
        '<span class="ency-rarity" style="color:' + rarityConf.color + '">' +
          '★'.repeat(rarityConf.stars) + '☆'.repeat(4 - rarityConf.stars) +
        '</span>' +
      '</div>' +
      '<div class="ency-emoji">' + item.emoji + '</div>' +
      '<div class="ency-visual">' + item.visual + '</div>' +
      '<h3 class="ency-name">' + item.name + '</h3>' +
      '<p class="ency-subtitle">' + item.subtitle + '</p>' +
      '<p class="ency-desc-short">' + item.description.substring(0, 100) + '...</p>' +
      '<button class="ency-read-btn">Baca Selengkapnya →</button>';

    card.querySelector(".ency-read-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      window.location.href = "detail.html?id=" + item.id;
    });
    grid.appendChild(card);
  });
}

// Filter tabs
document.querySelectorAll(".filter-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentFilter = tab.dataset.filter;
    renderEncyclopedia();
  });
});

document.getElementById("searchInput").addEventListener("input", renderEncyclopedia);

// ===== GACHA SYSTEM =====
function rollCard() {
  const rand = Math.random();
  let rarity;
  if (rand < 0.025) rarity = "legendary";
  else if (rand < 0.15) rarity = "epic";
  else if (rand < 0.40) rarity = "rare";
  else rarity = "common";

  const pool = SPACE_DATA.filter(d => d.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

function addCardsToCollection(cards) {
  cards.forEach(card => {
    const existing = collection.find(c => c.id === card.id);
    if (existing) {
      existing.count = (existing.count || 1) + 1;
    } else {
      collection.push(Object.assign({}, card, { count: 1, obtainedAt: Date.now() }));
    }
  });
  saveCollection();
  updateBadge();
}

function createRevealCard(cardData, index) {
  const rarityConf = RARITY_CONFIG[cardData.rarity];
  const catConf = CATEGORY_CONFIG[cardData.category];
  const el = document.createElement("div");
  el.className = "reveal-card rarity-" + cardData.rarity;
  el.style.setProperty("--rarity-color", rarityConf.color);
  el.style.setProperty("--rarity-glow", rarityConf.glow);
  el.style.setProperty("--card-bg", cardData.color);
  el.style.animationDelay = (index * 0.18) + "s";

  el.innerHTML =
    '<div class="reveal-card-inner">' +
      '<div class="reveal-card-front"><div class="reveal-question">?</div></div>' +
      '<div class="reveal-card-back">' +
        '<div class="rcard-shine"></div>' +
        '<div class="rcard-top">' +
          '<span class="rcard-rarity" style="color:' + rarityConf.color + '">' + rarityConf.label.toUpperCase() + '</span>' +
          '<span class="rcard-stars">' + '★'.repeat(rarityConf.stars) + '</span>' +
        '</div>' +
        '<div class="rcard-emoji">' + cardData.emoji + '</div>' +
        '<div class="rcard-visual">' + cardData.visual + '</div>' +
        '<div class="rcard-name">' + cardData.name + '</div>' +
        '<div class="rcard-subtitle">' + cardData.subtitle + '</div>' +
        '<div class="rcard-cat">' + catConf.icon + ' ' + catConf.label + '</div>' +
      '</div>' +
    '</div>';

  setTimeout(() => {
    el.classList.add("flipped");
    if (cardData.rarity === "legendary") el.classList.add("legendary-flash");
  }, 600 + index * 200);

  return el;
}

function openPack(count, cost) {
  if (!spendCoins(cost)) {
    showToast("🪙 Koin tidak cukup! Butuh " + cost + " koin. Kamu punya " + coins + " koin.");
    return;
  }

  const area = document.getElementById("cardsRevealArea");
  const actions = document.getElementById("gachaResultActions");
  area.innerHTML = "";
  pendingCards = [];
  actions.style.display = "none";

  const packCard = document.getElementById("packCard");
  packCard.classList.add("pack-opening");
  setTimeout(() => packCard.classList.remove("pack-opening"), 800);

  for (let i = 0; i < count; i++) {
    const card = rollCard();
    pendingCards.push(card);
    const el = createRevealCard(card, i);
    area.appendChild(el);
  }

  const revealDuration = 600 + count * 200 + 800;
  setTimeout(() => {
    addCardsToCollection(pendingCards);
    actions.style.display = "flex";
    const hasLegendary = pendingCards.some(c => c.rarity === "legendary");
    if (hasLegendary) showToast("🌟 LUAR BIASA! Kamu mendapatkan kartu Legendaris!");
    else showToast("✨ " + count + " kartu tersimpan ke koleksi!");
    pendingCards = [];
  }, revealDuration);
}

document.getElementById("openOne").addEventListener("click", () => openPack(1, 1));
document.getElementById("openFive").addEventListener("click", () => openPack(5, 4));

document.getElementById("btnKeepAll").addEventListener("click", () => {
  document.getElementById("gachaResultActions").style.display = "none";
  document.getElementById("cardsRevealArea").innerHTML = "";
  pendingCards = [];
});

// ===== COLLECTION =====
function renderCollection() {
  const grid = document.getElementById("collectionGrid");
  const stats = document.getElementById("collStats");

  const total = collection.length;
  const totalPossible = SPACE_DATA.length;
  const legendary = collection.filter(c => c.rarity === "legendary").length;
  const epic = collection.filter(c => c.rarity === "epic").length;
  const rare = collection.filter(c => c.rarity === "rare").length;
  const common = collection.filter(c => c.rarity === "common").length;

  stats.innerHTML =
    '<div class="stat-box"><div class="stat-num">' + total + '</div><div class="stat-lbl">Jenis Kartu</div></div>' +
    '<div class="stat-box"><div class="stat-num">' + totalPossible + '</div><div class="stat-lbl">Total Tersedia</div></div>' +
    '<div class="stat-box"><div class="stat-num" style="color:' + RARITY_CONFIG.legendary.color + '">' + legendary + '</div><div class="stat-lbl">Legendaris</div></div>' +
    '<div class="stat-box"><div class="stat-num" style="color:' + RARITY_CONFIG.epic.color + '">' + epic + '</div><div class="stat-lbl">Epik</div></div>' +
    '<div class="stat-box"><div class="stat-num" style="color:' + RARITY_CONFIG.rare.color + '">' + rare + '</div><div class="stat-lbl">Langka</div></div>' +
    '<div class="stat-box"><div class="stat-num" style="color:' + RARITY_CONFIG.common.color + '">' + common + '</div><div class="stat-lbl">Biasa</div></div>';

  const pct = Math.round((total / totalPossible) * 100);
  stats.innerHTML +=
    '<div class="collection-progress">' +
      '<div class="progress-label">Progres Koleksi: ' + total + '/' + totalPossible + ' (' + pct + '%)</div>' +
      '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
    '</div>';

  let filtered = collection;
  if (currentRarityFilter !== "semua") {
    filtered = collection.filter(c => c.rarity === currentRarityFilter);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-collection"><div class="empty-icon">🌌</div><p>Belum ada kartu' + (currentRarityFilter !== "semua" ? " " + currentRarityFilter : "") + '. Pergi ke <strong>Buka Paket</strong> untuk mulai mengumpulkan!</p></div>';
    return;
  }

  grid.innerHTML = "";
  filtered.sort((a, b) => {
    const order = { legendary: 0, epic: 1, rare: 2, common: 3 };
    return order[a.rarity] - order[b.rarity];
  });

  filtered.forEach((item, idx) => {
    const rarityConf = RARITY_CONFIG[item.rarity];
    const catConf = CATEGORY_CONFIG[item.category];
    const card = document.createElement("div");
    card.className = "coll-card rarity-" + item.rarity;
    card.style.setProperty("--rarity-color", rarityConf.color);
    card.style.setProperty("--rarity-glow", rarityConf.glow);
    card.style.setProperty("--card-bg", item.color);
    card.style.animationDelay = (idx * 0.05) + "s";
    card.innerHTML =
      '<div class="ccard-shine"></div>' +
      '<div class="ccard-top">' +
        '<span class="ccard-rarity" style="color:' + rarityConf.color + '">' + rarityConf.label.toUpperCase() + '</span>' +
        (item.count > 1 ? '<span class="ccard-count">x' + item.count + '</span>' : '') +
      '</div>' +
      '<div class="ccard-emoji">' + item.emoji + '</div>' +
      '<div class="ccard-visual">' + item.visual + '</div>' +
      '<div class="ccard-name">' + item.name + '</div>' +
      '<div class="ccard-subtitle">' + item.subtitle + '</div>' +
      '<div class="ccard-cat">' + catConf.icon + ' ' + catConf.label + '</div>' +
      '<div class="ccard-stars">' + '★'.repeat(rarityConf.stars) + '☆'.repeat(4 - rarityConf.stars) + '</div>';
    card.addEventListener("click", () => openModal(item));
    grid.appendChild(card);
  });
}

// Rarity filter
document.querySelectorAll(".coll-filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".coll-filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentRarityFilter = btn.dataset.rarity;
    renderCollection();
  });
});

// ===== UTILITIES =====
function updateBadge() {
  document.getElementById("collectionBadge").textContent = collection.length;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// ===== INIT =====
initStarfield();
renderEncyclopedia();
updateBadge();
updateCoinDisplay();

// Handle hash navigation (e.g. from detail.html links)
if (window.location.hash) {
  const hash = window.location.hash.replace("#", "");
  const validPages = ["ensiklopedia", "gacha", "koleksi"];
  if (validPages.includes(hash)) {
    navigate(hash);
  }
}