(() => {
  "use strict";

  const STORAGE_KEY = "seddikDesign_state_v1";
  const LEGACY_STORAGE_KEY = "atelierPub_state_v1";
  const ORDER_STATUSES = ["En attente", "En création", "En impression", "Prêt", "Livré"];

  // =========================================================
  // CONFIGURATION OFFICIELLE SEDDIK DESIGN
  // =========================================================
  function createDefaultWorkshop() {
    return {
      name: "Seddik Design",
      tagline: "Agence de publicité",
      manager: "Moulai Ali Aboubakker ES Seddik",
      address: "Belgaid, Bir El Djir, Oran, Algérie",
      phone: "07 93 55 11 16",
      email: "seddikgraphix@gmail.com",
      socials: "@Seddik.Design",
      rc: "31/00-0868230A21",
      nif: "199248010232531",
      art: "4840999570",
      logoDataUrl: ""
    };
  }

  function createDefaultTarifs() {
    return [
      // 1. Impression Grand Format (m²)
      { id: "t-bache-eco", name: "Bâche Éco-solvant", category: "Grand Format", mode: "m2", price: 1500, minM2: 0.5 },
      { id: "t-bache-uv", name: "Bâche UV Haute Définition", category: "Grand Format", mode: "m2", price: 2200, minM2: 0.5 },
      { id: "t-vinyle-lam", name: "Vinyle adhésif + Lamination", category: "Grand Format", mode: "m2", price: 2400, minM2: 0.5 },
      { id: "t-oneway-eco", name: "Vinyle micro-perforé OneWay Éco-Solvant (pose incluse)", category: "Grand Format", mode: "m2", price: 2500, minM2: 0.5 },
      { id: "t-oneway-uv", name: "Vinyle micro-perforé OneWay UV (pose incluse)", category: "Grand Format", mode: "m2", price: 3500, minM2: 0.5 },
      { id: "t-decapage", name: "Décapage de vitrine", category: "Grand Format", mode: "m2", price: 500, minM2: 1 },

      // 2. Enseignes & Signalétique
      { id: "t-alucobond-m2", name: "Caisson Alucobond sur mesure", category: "Enseignes", mode: "m2", price: 26400, minM2: 1 },
      { id: "t-enseigne-lum", name: "Enseigne lumineuse sur mesure", category: "Enseignes", mode: "m2", price: 22000, minM2: 1 },
      { id: "s-caisson-620", name: "Caisson Alucobond sur mesure (6,20 × 1,10 m)", category: "Enseignes", mode: "service", price: 180000 },
      { id: "s-caisson-cob", name: "Caisson LED COB double-face", category: "Enseignes", mode: "service", price: 35000 },
      { id: "s-panneau-led", name: "Panneau LED (Pharmacie, Laboratoire...)", category: "Enseignes", mode: "service", price: 45000 },
      { id: "s-plaque-porte", name: "Plaque de porte signalétique", category: "Enseignes", mode: "service", price: 3500 },

      // 3. Découpe & Gravure (atelier interne)
      { id: "t-cnc-mdf", name: "Découpe CNC / Laser — MDF", category: "CNC / Laser", mode: "m2", price: 4500, minM2: 0.5 },
      { id: "t-cnc-forex5", name: "Découpe CNC — Forex 5mm", category: "CNC / Laser", mode: "m2", price: 5000, minM2: 0.5 },
      { id: "t-cnc-forex15", name: "Découpe CNC — Forex 15mm", category: "CNC / Laser", mode: "m2", price: 9500, minM2: 0.5 },
      { id: "t-cnc-bois", name: "Découpe CNC / Laser — Bois", category: "CNC / Laser", mode: "m2", price: 6500, minM2: 0.5 },
      { id: "t-cnc-alucobond", name: "Découpe CNC — Alucobond", category: "CNC / Laser", mode: "m2", price: 8500, minM2: 0.5 },
      { id: "t-cnc-pmma", name: "Découpe Laser — PMMA 2.8mm", category: "CNC / Laser", mode: "m2", price: 7800, minM2: 0.5 },
      { id: "t-peinture-mdf", name: "Peinture MDF (finition atelier)", category: "CNC / Laser", mode: "m2", price: 2500, minM2: 0.5 },
      {
        id: "t-pmma-a5",
        name: "Découpe PMMA A5 (série)",
        category: "CNC / Laser",
        mode: "quantite",
        price: 250,
        tiers: [
          { qty: 50, total: 14000 },
          { qty: 100, total: 25000 },
          { qty: 200, total: 46000 }
        ]
      },
      {
        id: "t-dilophane",
        name: "Gravure laser Dilophane + Résine",
        category: "CNC / Laser",
        mode: "quantite",
        price: 300,
        tiers: [
          { qty: 50, total: 17500 },
          { qty: 100, total: 30000 },
          { qty: 200, total: 50000 }
        ]
      },

      // 4. Print, Flocage & Décoration
      {
        id: "t-cv-rv",
        name: "Cartes de visite 350g Recto/Verso",
        category: "Print",
        mode: "quantite",
        price: 20,
        tiers: [
          { qty: 100, total: 2000 },
          { qty: 250, total: 3800 },
          { qty: 500, total: 6000 },
          { qty: 1000, total: 9500 }
        ]
      },
      {
        id: "t-flyer-a5",
        name: "Flyers A5 170g Recto/Verso",
        category: "Print",
        mode: "quantite",
        price: 18,
        tiers: [
          { qty: 250, total: 4500 },
          { qty: 500, total: 7500 },
          { qty: 1000, total: 12000 },
          { qty: 2500, total: 24000 }
        ]
      },
      {
        id: "t-catalogues",
        name: "Catalogues / Brochures couleur",
        category: "Print",
        mode: "quantite",
        price: 350,
        tiers: [
          { qty: 50, total: 20000 },
          { qty: 100, total: 35000 },
          { qty: 250, total: 75000 }
        ]
      },
      {
        id: "t-affiches",
        name: "Affiches (A3 / A2)",
        category: "Print",
        mode: "quantite",
        price: 120,
        tiers: [
          { qty: 50, total: 6500 },
          { qty: 100, total: 11000 },
          { qty: 250, total: 23000 }
        ]
      },
      {
        id: "t-flocage",
        name: "Flocage textile (T-shirts / Casquettes)",
        category: "Flocage",
        mode: "quantite",
        price: 900,
        tiers: [
          { qty: 10, total: 10000 },
          { qty: 25, total: 22500 },
          { qty: 50, total: 40000 },
          { qty: 100, total: 70000 }
        ]
      },
      { id: "s-deco-int", name: "Décoration intérieure sur mesure", category: "Décoration", mode: "service", price: 15000 },
      { id: "s-infographie", name: "Conception graphique / Maquette BAT", category: "Service", mode: "service", price: 3000 },

      // Finitions
      { id: "f-oeillets", name: "Pose d'œillets + Ourlet", category: "Finition", mode: "finition", price: 350, scope: "m2" },
      { id: "f-lamination", name: "Lamination / Plastification anti-UV", category: "Finition", mode: "finition", price: 600, scope: "m2" },
      { id: "f-led-cob", name: "Intégration éclairage LED COB", category: "Finition", mode: "finition", price: 4500, scope: "m2_fixed" },
      { id: "f-pelliculage", name: "Pelliculage Mat / Soft-Touch", category: "Finition", mode: "finition", price: 1500, scope: "quantite_fixed" }
    ];
  }

  function createDefaultState() {
    const today = todayISO();
    return {
      workshop: createDefaultWorkshop(),
      tarifs: createDefaultTarifs(),
      clients: [
        {
          id: "c-1",
          name: "Pharmacie Belgaid",
          phone: "0550 10 20 30",
          email: "",
          address: "Belgaid, Bir El Djir, Oran",
          notes: "Factures proforma avec TVA 19%."
        },
        {
          id: "c-2",
          name: "Showroom El Djir",
          phone: "0771 45 88 12",
          email: "contact@showroom-oran.dz",
          address: "Bir El Djir, Oran",
          notes: ""
        }
      ],
      orders: [
        {
          id: "ord-101",
          number: "CMD-2026-001",
          date: today,
          dueDate: addDaysISO(today, 3),
          clientId: "c-2",
          clientName: "Showroom El Djir",
          clientPhone: "0771 45 88 12",
          description: "Caisson Alucobond sur mesure (6,20 × 1,10 m) + OneWay UV vitrine 8 m²",
          status: "En impression",
          total: 208000,
          deposit: 100000,
          notes: "Pose à Bir El Djir."
        },
        {
          id: "ord-102",
          number: "CMD-2026-002",
          date: today,
          dueDate: addDaysISO(today, 1),
          clientId: "c-1",
          clientName: "Pharmacie Belgaid",
          clientPhone: "0550 10 20 30",
          description: "100 Découpes PMMA A5 série + Panneau LED Pharmacie",
          status: "Prêt",
          total: 70000,
          deposit: 70000,
          notes: "Soldé."
        }
      ],
      quotes: [],
      counters: {
        quote: 1,
        order: 3
      },
      activeQuote: null
    };
  }

  function createEmptyQuote(quoteSeq, docType = "DEVIS") {
    const prefix = docType === "PROFORMA" ? "PRO" : "DEV";
    return {
      id: "q-" + Date.now(),
      docType,
      number: formatDocNumber(prefix, quoteSeq),
      date: todayISO(),
      clientId: "",
      clientName: "",
      clientPhone: "",
      items: [],
      discountValue: 0,
      discountType: "percent",
      tvaRate: 0,
      validityDays: 15,
      depositPercent: 50,
      notes: "Délai de réalisation convenu après validation BAT et versement de l'acompte."
    };
  }

  // =========================================================
  // ÉTAT GLOBAL & SAUVEGARDE AUTOMATIQUE
  // =========================================================
  let state = loadState();
  let currentCalcMode = "m2";
  let orderFilterStatus = "all";
  let tarifFilterCat = "all";

  if (!state.activeQuote) {
    state.activeQuote = createEmptyQuote(state.counters.quote);
    saveState(false);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const defaults = createDefaultState();
        return {
          ...defaults,
          ...parsed,
          workshop: { ...defaults.workshop, ...(parsed.workshop || {}) },
          counters: { ...defaults.counters, ...(parsed.counters || {}) }
        };
      }
      // Migration douce depuis l'ancienne clé tout en appliquant la config officielle Seddik Design
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      const defaults = createDefaultState();
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        return {
          ...defaults,
          clients: Array.isArray(legacy.clients) && legacy.clients.length ? legacy.clients : defaults.clients,
          orders: Array.isArray(legacy.orders) && legacy.orders.length ? legacy.orders : defaults.orders,
          quotes: Array.isArray(legacy.quotes) ? legacy.quotes : []
        };
      }
      return defaults;
    } catch (err) {
      console.error("Erreur lecture localStorage:", err);
      return createDefaultState();
    }
  }

  function saveState(showIndicator = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (showIndicator) {
        const el = document.getElementById("autosaveStatus");
        if (el) {
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, "0");
          const mm = String(now.getMinutes()).padStart(2, "0");
          el.querySelector("span:last-child").textContent = `Sauvegardé à ${hh}:${mm}`;
        }
      }
    } catch (err) {
      console.error("Erreur sauvegarde localStorage:", err);
      showToast("Impossible de sauvegarder dans le navigateur (stockage plein ?).", "warning");
    }
  }

  // =========================================================
  // LOGO SEDDIK DESIGN (FICHIER ./logo.png, UPLOAD OU MONOGRAMME SVG)
  // =========================================================
  function getMonogramSVG(compact = false) {
    if (compact) {
      // Version compacte pour la barre latérale (DE [S] IGN)
      return `
        <svg viewBox="0 0 120 56" width="38" height="28" xmlns="http://www.w3.org/2000/svg" aria-label="Seddik Design">
          <text x="6" y="34" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="18" fill="#08121B" letter-spacing="0.5">DE</text>
          <rect x="38" y="6" width="40" height="40" fill="#0E4A52" stroke="#08121B" stroke-width="2.5"/>
          <text x="58" y="36" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-weight="900" font-size="27" fill="#FFFFFF">S</text>
          <text x="84" y="34" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="18" fill="#08121B" letter-spacing="0.5">IGN</text>
        </svg>
      `;
    }
    // Version complète pour en-tête PDF et aperçu paramètres
    return `
      <svg viewBox="0 0 210 74" width="108" height="38" xmlns="http://www.w3.org/2000/svg" aria-label="Seddik Design">
        <text x="14" y="35" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="24" fill="#08121B" letter-spacing="1">DE</text>
        <rect x="58" y="4" width="44" height="44" fill="#0E4A52" stroke="#08121B" stroke-width="3"/>
        <text x="80" y="36" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-weight="900" font-size="30" fill="#FFFFFF">S</text>
        <text x="108" y="35" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="24" fill="#08121B" letter-spacing="1">IGN</text>
        <text x="105" y="61" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="10.5" fill="#08121B" letter-spacing="1.2">SEDDIK DESIGN</text>
        <text x="105" y="72" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-weight="600" font-size="7.5" fill="#33617A" letter-spacing="1">AGENCE DE PUBLICITÉ</text>
      </svg>
    `;
  }

  function renderLogoHTML(compact = false) {
    const customLogo = state.workshop.logoDataUrl;
    if (customLogo) {
      return `<img src="${customLogo}" alt="Seddik Design" />`;
    }
    const fallbackSvg = getMonogramSVG(compact);
    return `
      <img src="./logo.png" alt="Seddik Design" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
      <span style="display:none;line-height:0;">${fallbackSvg}</span>
    `;
  }

  // =========================================================
  // CONVERSION MONTANT EN TOUTES LETTRES (FRANÇAIS / DZD)
  // =========================================================
  function numberToFrenchWords(num) {
    const n = Math.round(Math.abs(Number(num) || 0));
    if (n === 0) return "zéro";

    const units = [
      "", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf",
      "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize",
      "dix-sept", "dix-huit", "dix-neuf"
    ];
    const tens = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];

    function underHundred(x) {
      if (x < 20) return units[x];
      const t = Math.floor(x / 10);
      const u = x % 10;
      if (t === 7 || t === 9) {
        const sub = 10 + u;
        if (t === 7 && u === 1) return "soixante et onze";
        return `${tens[t]}-${units[sub]}`;
      }
      if (u === 0) {
        return t === 8 ? "quatre-vingts" : tens[t];
      }
      if (u === 1 && t !== 8) {
        return `${tens[t]} et un`;
      }
      return `${tens[t]}-${units[u]}`;
    }

    function underThousand(x) {
      const h = Math.floor(x / 100);
      const rest = x % 100;
      let res = "";
      if (h > 0) {
        if (h === 1) res = "cent";
        else res = `${units[h]} cent${rest === 0 ? "s" : ""}`;
      }
      if (rest > 0) {
        res += (res ? " " : "") + underHundred(rest);
      }
      return res;
    }

    const parts = [];
    const milliards = Math.floor(n / 1_000_000_000);
    const millions = Math.floor((n % 1_000_000_000) / 1_000_000);
    const milliers = Math.floor((n % 1_000_000) / 1000);
    const reste = n % 1000;

    if (milliards > 0) {
      parts.push(`${underThousand(milliards)} milliard${milliards > 1 ? "s" : ""}`);
    }
    if (millions > 0) {
      parts.push(`${underThousand(millions)} million${millions > 1 ? "s" : ""}`);
    }
    if (milliers > 0) {
      if (milliers === 1) parts.push("mille");
      else parts.push(`${underThousand(milliers)} mille`);
    }
    if (reste > 0) {
      parts.push(underThousand(reste));
    }
    return parts.join(" ");
  }

  function formatAmountInWords(amount) {
    const n = Math.round(Math.abs(Number(amount) || 0));
    const words = numberToFrenchWords(n);
    return `${words} dinar${n > 1 ? "s" : ""}`;
  }

  // =========================================================
  // UTILITAIRES
  // =========================================================
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDaysISO(iso, days) {
    const d = new Date(iso + "T00:00:00");
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function formatDateFR(iso) {
    if (!iso) return "—";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }

  function formatDocNumber(prefix, seq) {
    const year = new Date().getFullYear();
    return `${prefix}-${year}-${String(seq).padStart(3, "0")}`;
  }

  function formatDZD(val) {
    const num = Math.round(Number(val) || 0);
    return num.toLocaleString("fr-DZ").replace(/\u202f|\u00a0/g, " ") + " DA";
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uid(prefix = "id") {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s";
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  // =========================================================
  // NAVIGATION & MODALES
  // =========================================================
  const TAB_META = {
    devis: {
      title: "Calculateur de Devis & Proforma",
      subtitle: "Grand format, enseignes Alucobond, découpe CNC/Laser et print en DZD"
    },
    commandes: {
      title: "Suivi des Commandes",
      subtitle: "Avancement atelier, acomptes versés et reste à payer en DZD"
    },
    clients: {
      title: "Gestion des Clients",
      subtitle: "Répertoire clients avec suivi automatique des commandes et soldes"
    },
    tarifs: {
      title: "Tarifs & Paramètres Seddik Design",
      subtitle: "Personnalisez vos prix, logo et mentions légales pour l'export PDF"
    }
  };

  function switchTab(tabName) {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
    const meta = TAB_META[tabName] || TAB_META.devis;
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.subtitle;
    document.getElementById("sidebar").classList.remove("open");
  }

  function openModal(modalId) {
    const backdrop = document.getElementById("modalBackdrop");
    backdrop.classList.remove("hidden");
    backdrop.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
    document.getElementById(modalId).classList.remove("hidden");
  }

  function closeModals() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
  }

  // =========================================================
  // CALCULATEUR DE DEVIS / FACTURE PROFORMA
  // =========================================================
  function populateCalculatorSelects() {
    const m2Products = state.tarifs.filter((t) => t.mode === "m2");
    const qtyProducts = state.tarifs.filter((t) => t.mode === "quantite");
    const m2Finishes = state.tarifs.filter((t) => t.mode === "finition" && (t.scope === "m2" || t.scope === "m2_fixed"));
    const qtyFinishes = state.tarifs.filter((t) => t.mode === "finition" && t.scope === "quantite_fixed");
    const services = state.tarifs.filter((t) => t.mode === "service");

    const m2Select = document.getElementById("m2ProductSelect");
    const prevM2 = m2Select.value;
    m2Select.innerHTML = m2Products
      .map((t) => `<option value="${escapeHTML(t.id)}">[${escapeHTML(t.category)}] ${escapeHTML(t.name)} — ${formatDZD(t.price)}/m²</option>`)
      .join("");
    if (prevM2 && m2Products.some((t) => t.id === prevM2)) m2Select.value = prevM2;
    syncSelectedM2Product();

    const m2FinishSel = document.getElementById("m2FinishSelect");
    m2FinishSel.innerHTML =
      `<option value="">Aucune finition (+0 DA)</option>` +
      m2Finishes
        .map((f) => {
          const suffix = f.scope === "m2" ? "/m²" : "/pièce";
          return `<option value="${escapeHTML(f.id)}">${escapeHTML(f.name)} (+${formatDZD(f.price)}${suffix})</option>`;
        })
        .join("");

    const qtySelect = document.getElementById("qtyProductSelect");
    const prevQty = qtySelect.value;
    qtySelect.innerHTML = qtyProducts
      .map((t) => `<option value="${escapeHTML(t.id)}">[${escapeHTML(t.category)}] ${escapeHTML(t.name)}</option>`)
      .join("");
    if (prevQty && qtyProducts.some((t) => t.id === prevQty)) qtySelect.value = prevQty;
    syncSelectedQtyProduct();

    const qtyOptSel = document.getElementById("qtyOptionSelect");
    qtyOptSel.innerHTML =
      `<option value="">Standard (+0 DA)</option>` +
      qtyFinishes.map((f) => `<option value="${escapeHTML(f.id)}">${escapeHTML(f.name)} (+${formatDZD(f.price)})</option>`).join("");

    const freePresetSel = document.getElementById("freePresetSelect");
    freePresetSel.innerHTML =
      `<option value="">— Saisie manuelle —</option>` +
      services.map((s) => `<option value="${escapeHTML(s.id)}">[${escapeHTML(s.category)}] ${escapeHTML(s.name)} (${formatDZD(s.price)})</option>`).join("");

    updateLiveEstimate();
  }

  function syncSelectedM2Product() {
    const id = document.getElementById("m2ProductSelect").value;
    const prod = state.tarifs.find((t) => t.id === id);
    if (prod) {
      document.getElementById("m2CustomPrice").value = prod.price;
    }
  }

  function syncSelectedQtyProduct() {
    const id = document.getElementById("qtyProductSelect").value;
    const prod = state.tarifs.find((t) => t.id === id);
    const packSel = document.getElementById("qtyPackSelect");
    if (!prod) {
      packSel.innerHTML = `<option value="">Quantité libre</option>`;
      return;
    }
    const tiers = Array.isArray(prod.tiers) ? prod.tiers : [];
    if (tiers.length > 0) {
      packSel.innerHTML =
        tiers
          .map((tier) => `<option value="${tier.qty}">${tier.qty} ex. — ${formatDZD(tier.total)} (${(tier.total / tier.qty).toFixed(1)} DA/u)</option>`)
          .join("") + `<option value="custom">Quantité personnalisée</option>`;
      const defaultTier = tiers[Math.min(1, tiers.length - 1)];
      packSel.value = String(defaultTier.qty);
      document.getElementById("qtyAmount").value = defaultTier.qty;
      document.getElementById("qtyUnitPrice").value = Number((defaultTier.total / defaultTier.qty).toFixed(2));
    } else {
      packSel.innerHTML = `<option value="custom">Prix unitaire standard</option>`;
      document.getElementById("qtyAmount").value = 100;
      document.getElementById("qtyUnitPrice").value = prod.price;
    }
  }

  function applyTierPriceForAmount(prod, qty) {
    if (!prod || !Array.isArray(prod.tiers) || prod.tiers.length === 0) return;
    const sorted = [...prod.tiers].sort((a, b) => a.qty - b.qty);
    let matched = sorted[0];
    for (const tier of sorted) {
      if (qty >= tier.qty) matched = tier;
    }
    document.getElementById("qtyUnitPrice").value = Number((matched.total / matched.qty).toFixed(2));
  }

  function computeCurrentLineDraft() {
    const note = document.getElementById("itemNote").value.trim();

    if (currentCalcMode === "m2") {
      const prodId = document.getElementById("m2ProductSelect").value;
      const prod = state.tarifs.find((t) => t.id === prodId);
      const unit = document.getElementById("m2UnitSelect").value;
      const rawW = Math.max(0, parseFloat(document.getElementById("m2Width").value) || 0);
      const rawH = Math.max(0, parseFloat(document.getElementById("m2Height").value) || 0);
      const qty = Math.max(1, parseInt(document.getElementById("m2Qty").value, 10) || 1);
      const pricePerM2 = Math.max(0, parseFloat(document.getElementById("m2CustomPrice").value) || 0);

      const widthM = unit === "cm" ? rawW / 100 : rawW;
      const heightM = unit === "cm" ? rawH / 100 : rawH;
      const actualUnitArea = widthM * heightM;
      const minM2 = prod && prod.minM2 ? prod.minM2 : 0;
      const billableUnitArea = Math.max(actualUnitArea, minM2);
      const totalArea = billableUnitArea * qty;

      const finishId = document.getElementById("m2FinishSelect").value;
      const finish = state.tarifs.find((t) => t.id === finishId);
      let finishCost = 0;
      let finishLabel = "";
      if (finish) {
        finishCost = finish.scope === "m2" ? finish.price * totalArea : finish.price * qty;
        finishLabel = finish.name;
      }

      const total = Math.round(totalArea * pricePerM2 + finishCost);
      const unitLabel = unit === "cm" ? `${rawW}×${rawH} cm` : `${rawW}×${rawH} m`;
      const minApplied = minM2 > 0 && actualUnitArea < minM2 ? ` (min. ${minM2} m²)` : "";
      const metaText = `Surface : ${totalArea.toFixed(2)} m²${minApplied} • ${formatDZD(pricePerM2)}/m²${finishLabel ? ` + ${finishLabel}` : ""}`;

      return {
        valid: rawW > 0 && rawH > 0 && !!prod,
        metaText,
        item: {
          id: uid("line"),
          mode: "m2",
          title: prod ? prod.name : "Impression m²",
          details: `${unitLabel} × ${qty} ex. (${totalArea.toFixed(2)} m²)${finishLabel ? " • " + finishLabel : ""}${note ? " — " + note : ""}`,
          qtyLabel: `${totalArea.toFixed(2)} m²`,
          unitPrice: totalArea > 0 ? Math.round(total / totalArea) : pricePerM2,
          total
        }
      };
    }

    if (currentCalcMode === "quantite") {
      const prodId = document.getElementById("qtyProductSelect").value;
      const prod = state.tarifs.find((t) => t.id === prodId);
      const qty = Math.max(1, parseInt(document.getElementById("qtyAmount").value, 10) || 1);
      const unitPrice = Math.max(0, parseFloat(document.getElementById("qtyUnitPrice").value) || 0);
      const optId = document.getElementById("qtyOptionSelect").value;
      const opt = state.tarifs.find((t) => t.id === optId);
      const optCost = opt ? opt.price : 0;

      const total = Math.round(qty * unitPrice + optCost);
      const metaText = `${qty} ex. × ${unitPrice.toFixed(2).replace(/\.00$/, "")} DA${opt ? ` + ${opt.name}` : ""}`;

      return {
        valid: qty > 0 && !!prod,
        metaText,
        item: {
          id: uid("line"),
          mode: "quantite",
          title: prod ? prod.name : "Série / Print",
          details: `${qty} ex.${opt ? " • " + opt.name : ""}${note ? " — " + note : ""}`,
          qtyLabel: `${qty} ex.`,
          unitPrice: Math.round(total / qty),
          total
        }
      };
    }

    const title = document.getElementById("freeTitle").value.trim() || "Prestation sur mesure";
    const qty = Math.max(1, parseInt(document.getElementById("freeQty").value, 10) || 1);
    const unitPrice = Math.max(0, parseFloat(document.getElementById("freePrice").value) || 0);
    const total = Math.round(qty * unitPrice);

    return {
      valid: title.length > 0 && unitPrice >= 0,
      metaText: `${qty} × ${formatDZD(unitPrice)}`,
      item: {
        id: uid("line"),
        mode: "libre",
        title,
        details: note || "Prestation sur mesure",
        qtyLabel: `${qty}`,
        unitPrice,
        total
      }
    };
  }

  function updateLiveEstimate() {
    const draft = computeCurrentLineDraft();
    document.getElementById("liveEstimateMeta").textContent = draft.metaText;
    document.getElementById("liveEstimateTotal").textContent = formatDZD(draft.item.total);
  }

  function calculateQuoteTotals(quote) {
    const subtotal = quote.items.reduce((acc, it) => acc + (Number(it.total) || 0), 0);
    const discVal = Math.max(0, Number(quote.discountValue) || 0);
    let discountAmount = 0;
    if (quote.discountType === "percent") {
      discountAmount = Math.round((subtotal * Math.min(100, discVal)) / 100);
    } else {
      discountAmount = Math.min(subtotal, Math.round(discVal));
    }
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const tvaRate = Number(quote.tvaRate) || 0;
    const tvaAmount = Math.round((afterDiscount * tvaRate) / 100);
    const grandTotal = afterDiscount + tvaAmount;
    const depositPct = Math.min(100, Math.max(0, Number(quote.depositPercent) || 0));
    const suggestedDeposit = Math.round((grandTotal * depositPct) / 100);
    return { subtotal, discountAmount, afterDiscount, tvaRate, tvaAmount, grandTotal, depositPct, suggestedDeposit };
  }

  function renderActiveQuote() {
    const q = state.activeQuote;
    const docType = q.docType || "DEVIS";
    document.getElementById("quoteDocType").value = docType;
    document.getElementById("quoteNumberDisplay").textContent = q.number;
    document.getElementById("quoteDateDisplay").textContent = formatDateFR(q.date);

    const clientSel = document.getElementById("quoteClientSelect");
    clientSel.innerHTML =
      `<option value="">— Client passager / Nouveau —</option>` +
      state.clients
        .map((c) => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}${c.phone ? " (" + escapeHTML(c.phone) + ")" : ""}</option>`)
        .join("");
    clientSel.value = q.clientId || "";
    document.getElementById("quoteClientName").value = q.clientName || "";
    document.getElementById("quoteClientPhone").value = q.clientPhone || "";

    document.getElementById("quoteDiscountValue").value = q.discountValue;
    document.getElementById("quoteDiscountType").value = q.discountType;
    document.querySelectorAll("[data-discount-preset]").forEach((btn) => {
      const preset = Number(btn.dataset.discountPreset);
      const isActive = q.discountType === "percent" && Number(q.discountValue) === preset;
      btn.classList.toggle("active-preset", isActive);
    });

    document.getElementById("quoteTvaRate").value = String(q.tvaRate);
    document.getElementById("quoteValidity").value = q.validityDays;
    document.getElementById("quoteDepositPercent").value = q.depositPercent;
    document.getElementById("quoteNotes").value = q.notes;

    const tbody = document.getElementById("quoteLinesBody");
    const emptyEl = document.getElementById("quoteEmptyState");
    if (q.items.length === 0) {
      tbody.innerHTML = "";
      emptyEl.classList.remove("hidden");
    } else {
      emptyEl.classList.add("hidden");
      tbody.innerHTML = q.items
        .map(
          (item) => `
          <tr>
            <td>
              <strong>${escapeHTML(item.title)}</strong>
              <div class="muted-text">${escapeHTML(item.details)}</div>
            </td>
            <td class="num">${escapeHTML(item.qtyLabel)}</td>
            <td class="num">${formatDZD(item.unitPrice)}</td>
            <td class="num"><strong>${formatDZD(item.total)}</strong></td>
            <td class="action-col">
              <button type="button" class="icon-btn danger" data-remove-line="${escapeHTML(item.id)}" title="Retirer cette ligne">&times;</button>
            </td>
          </tr>
        `
        )
        .join("");
    }

    const totals = calculateQuoteTotals(q);
    document.getElementById("quoteSubtotal").textContent = formatDZD(totals.subtotal);

    const discRow = document.getElementById("quoteDiscountRow");
    const netHtRow = document.getElementById("quoteNetHtRow");
    if (totals.discountAmount > 0) {
      discRow.classList.remove("hidden");
      document.getElementById("quoteDiscountAmount").textContent = "- " + formatDZD(totals.discountAmount);
      netHtRow.classList.remove("hidden");
      document.getElementById("quoteNetHt").textContent = formatDZD(totals.afterDiscount);
    } else {
      discRow.classList.add("hidden");
      netHtRow.classList.add("hidden");
    }

    const tvaRow = document.getElementById("quoteTvaRow");
    if (totals.tvaRate > 0) {
      tvaRow.classList.remove("hidden");
      tvaRow.querySelector("span").textContent = `TVA (${totals.tvaRate}%)`;
      document.getElementById("quoteTvaAmount").textContent = formatDZD(totals.tvaAmount);
      document.getElementById("quoteNetLabel").textContent = "Net à payer TTC";
    } else {
      tvaRow.classList.add("hidden");
      document.getElementById("quoteNetLabel").textContent = "Net à payer HT";
    }

    document.getElementById("quoteGrandTotal").textContent = formatDZD(totals.grandTotal);
    document.getElementById("quoteDepositPctLabel").textContent = totals.depositPct;
    document.getElementById("quoteDepositSuggested").textContent = formatDZD(totals.suggestedDeposit);

    const wordsPrefix = docType === "PROFORMA" ? "La facture s'est arrêtée à :" : "Le devis s'est arrêté à :";
    document.getElementById("quoteAmountWordsPrefix").textContent = wordsPrefix;
    document.getElementById("quoteAmountWordsText").textContent = formatAmountInWords(totals.grandTotal);

    const depositInput = document.getElementById("convertOrderDeposit");
    if (!depositInput.dataset.userEdited) {
      depositInput.placeholder = String(totals.suggestedDeposit);
    }

    renderSavedQuotesList();
  }

  function renderSavedQuotesList() {
    document.getElementById("savedQuotesCount").textContent = state.quotes.length;
    const container = document.getElementById("savedQuotesList");
    if (state.quotes.length === 0) {
      container.innerHTML = `<div class="muted-text">Aucun document enregistré. Cliquez sur « Sauvegarder » pour archiver un devis ou une facture proforma.</div>`;
      return;
    }
    container.innerHTML = state.quotes
      .map((q) => {
        const totals = calculateQuoteTotals(q);
        const typeTag = q.docType === "PROFORMA" ? "PROFORMA" : "DEVIS";
        return `
          <div class="saved-quote-item">
            <div class="saved-quote-info">
              <strong>${escapeHTML(q.number)}</strong> <span class="pill pill-muted">${typeTag}</span> — ${escapeHTML(q.clientName || "Client passager")}
              <div>${formatDateFR(q.date)} • ${q.items.length} ligne(s) • ${formatDZD(totals.grandTotal)}</div>
            </div>
            <div class="saved-quote-actions">
              <button type="button" class="btn btn-ghost btn-xs" data-load-quote="${escapeHTML(q.id)}">Ouvrir</button>
              <button type="button" class="icon-btn danger" data-delete-quote="${escapeHTML(q.id)}" title="Supprimer">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // =========================================================
  // IMPRESSION / EXPORT PDF A4 (EN-TÊTE & PIED DE PAGE SEDDIK DESIGN)
  // =========================================================
  function buildPrintLegalFooter() {
    const ws = state.workshop;
    const line1 = [
      ws.name,
      ws.tagline,
      ws.manager ? `Gérant : ${ws.manager}` : ""
    ]
      .filter(Boolean)
      .join(" — ");
    const line2 = [
      ws.rc ? `RC : ${ws.rc}` : "",
      ws.nif ? `NIF : ${ws.nif}` : "",
      ws.art ? `ART : ${ws.art}` : ""
    ]
      .filter(Boolean)
      .join(" • ");
    const line3 = [
      ws.address,
      ws.phone ? `Tél/WhatsApp : ${ws.phone}` : "",
      ws.email,
      ws.socials
    ]
      .filter(Boolean)
      .join(" • ");

    return `
      <footer class="print-legal-footer">
        <div><strong>${escapeHTML(line1)}</strong></div>
        ${line2 ? `<div>${escapeHTML(line2)}</div>` : ""}
        <div>${escapeHTML(line3)}</div>
      </footer>
    `;
  }

  function printQuoteDocument(quote) {
    if (quote.items.length === 0) {
      showToast("Ajoutez au moins un article avant d'imprimer.", "warning");
      return;
    }
    const ws = state.workshop;
    const totals = calculateQuoteTotals(quote);
    const isProforma = quote.docType === "PROFORMA";
    const docLabel = isProforma ? "FACTURE PROFORMA" : "DEVIS";
    const wordsLabel = isProforma ? "La facture s'est arrêtée à :" : "Le devis s'est arrêté à :";
    const amountWords = formatAmountInWords(totals.grandTotal);

    const rowsHTML = quote.items
      .map(
        (it, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td>
            <strong>${escapeHTML(it.title)}</strong><br/>
            <span style="color:#334155;font-size:10.5px;">${escapeHTML(it.details)}</span>
          </td>
          <td class="num">${escapeHTML(it.qtyLabel)}</td>
          <td class="num">${formatDZD(it.unitPrice)}</td>
          <td class="num"><strong>${formatDZD(it.total)}</strong></td>
        </tr>
      `
      )
      .join("");

    const printEl = document.getElementById("printDocument");
    printEl.innerHTML = `
      <div class="print-header">
        <div class="print-brand-left">
          <div class="print-logo-wrap">${renderLogoHTML(false)}</div>
          <div class="print-workshop">
            <h1>${escapeHTML(ws.name)}</h1>
            ${ws.tagline ? `<p class="print-subtitle">${escapeHTML(ws.tagline)}</p>` : ""}
            ${ws.address ? `<p>${escapeHTML(ws.address)}</p>` : ""}
            <p>${ws.phone ? `Tél / WhatsApp : ${escapeHTML(ws.phone)}` : ""}${ws.email ? ` • ${escapeHTML(ws.email)}` : ""}</p>
            ${ws.socials ? `<p>Réseaux : ${escapeHTML(ws.socials)}</p>` : ""}
          </div>
        </div>
        <div class="print-doc-meta">
          <div class="doc-type">${docLabel}</div>
          <p><strong>N° :</strong> ${escapeHTML(quote.number)}</p>
          <p><strong>Date :</strong> ${formatDateFR(quote.date)}</p>
          <p><strong>Validité :</strong> ${quote.validityDays} jours</p>
        </div>
      </div>

      <div class="print-client-box">
        <strong>Client : ${escapeHTML(quote.clientName || "Client passager")}</strong>
        ${quote.clientPhone ? `<span>Téléphone : ${escapeHTML(quote.clientPhone)}</span>` : ""}
      </div>

      <table class="print-table">
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th>Désignation &amp; Spécifications</th>
            <th class="num">Qté / Surf.</th>
            <th class="num">P.U. HT</th>
            <th class="num">Total HT</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>

      <div class="print-bottom-grid">
        <div class="print-notes">
          <p><strong>Conditions &amp; Délais :</strong> ${escapeHTML(quote.notes || "—")}</p>
          <p style="margin-top:4px;">Acompte souhaité à la commande (${totals.depositPct}%) : <strong>${formatDZD(totals.suggestedDeposit)}</strong></p>
          <div class="print-words-banner">
            <span>${wordsLabel}</span><br/>
            <strong style="text-transform:capitalize;">${escapeHTML(amountWords)}</strong>
          </div>
        </div>
        <div class="print-totals">
          <div class="print-total-row"><span>Sous-total HT</span><strong>${formatDZD(totals.subtotal)}</strong></div>
          ${totals.discountAmount > 0 ? `<div class="print-total-row"><span>Remise</span><strong>- ${formatDZD(totals.discountAmount)}</strong></div>` : ""}
          ${totals.discountAmount > 0 ? `<div class="print-total-row"><span>Net HT</span><strong>${formatDZD(totals.afterDiscount)}</strong></div>` : ""}
          ${totals.tvaRate > 0 ? `<div class="print-total-row"><span>TVA (${totals.tvaRate}%)</span><strong>${formatDZD(totals.tvaAmount)}</strong></div>` : ""}
          <div class="print-total-row net"><span>NET À PAYER ${totals.tvaRate > 0 ? "TTC" : "HT"}</span><strong>${formatDZD(totals.grandTotal)}</strong></div>
        </div>
      </div>

      <div class="print-signatures">
        <div class="print-sign-box">Cachet &amp; Signature — ${escapeHTML(ws.name)}</div>
        <div class="print-sign-box">Bon pour accord (Client)</div>
      </div>

      ${buildPrintLegalFooter()}
    `;
    window.print();
  }

  function printOrderReceipt(order) {
    const ws = state.workshop;
    const remaining = Math.max(0, (Number(order.total) || 0) - (Number(order.deposit) || 0));
    const printEl = document.getElementById("printDocument");
    printEl.innerHTML = `
      <div class="print-header">
        <div class="print-brand-left">
          <div class="print-logo-wrap">${renderLogoHTML(false)}</div>
          <div class="print-workshop">
            <h1>${escapeHTML(ws.name)}</h1>
            ${ws.tagline ? `<p class="print-subtitle">${escapeHTML(ws.tagline)}</p>` : ""}
            ${ws.address ? `<p>${escapeHTML(ws.address)}</p>` : ""}
            <p>${ws.phone ? `Tél / WhatsApp : ${escapeHTML(ws.phone)}` : ""}${ws.email ? ` • ${escapeHTML(ws.email)}` : ""}</p>
          </div>
        </div>
        <div class="print-doc-meta">
          <div class="doc-type">BON DE COMMANDE</div>
          <p><strong>N° :</strong> ${escapeHTML(order.number)}</p>
          <p><strong>Date :</strong> ${formatDateFR(order.date)}</p>
          ${order.dueDate ? `<p><strong>Livraison prévue :</strong> ${formatDateFR(order.dueDate)}</p>` : ""}
        </div>
      </div>

      <div class="print-client-box">
        <strong>Client : ${escapeHTML(order.clientName)}</strong>
        ${order.clientPhone ? `<span>Téléphone : ${escapeHTML(order.clientPhone)}</span> • ` : ""}
        <span>Statut : <strong>${escapeHTML(order.status)}</strong></span>
      </div>

      <table class="print-table">
        <thead>
          <tr>
            <th>Description des travaux</th>
            <th class="num" style="width:150px;">Montant Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              ${escapeHTML(order.description)}
              ${order.notes ? `<div style="color:#334155;font-size:10.5px;margin-top:4px;">Note : ${escapeHTML(order.notes)}</div>` : ""}
            </td>
            <td class="num"><strong>${formatDZD(order.total)}</strong></td>
          </tr>
        </tbody>
      </table>

      <div class="print-bottom-grid">
        <div class="print-notes">
          <p>Merci pour votre confiance. Veuillez présenter ce bon lors du retrait de votre commande.</p>
          <div class="print-words-banner">
            <span>Montant total arrêté à :</span><br/>
            <strong style="text-transform:capitalize;">${escapeHTML(formatAmountInWords(order.total))}</strong>
          </div>
        </div>
        <div class="print-totals">
          <div class="print-total-row"><span>Montant Total</span><strong>${formatDZD(order.total)}</strong></div>
          <div class="print-total-row"><span>Acompte versé</span><strong>${formatDZD(order.deposit)}</strong></div>
          <div class="print-total-row net"><span>RESTE À PAYER</span><strong>${formatDZD(remaining)}</strong></div>
        </div>
      </div>

      <div class="print-signatures">
        <div class="print-sign-box">Cachet ${escapeHTML(ws.name)}</div>
        <div class="print-sign-box">Signature Client</div>
      </div>

      ${buildPrintLegalFooter()}
    `;
    window.print();
  }

  // =========================================================
  // SUIVI DES COMMANDES
  // =========================================================
  function renderOrders() {
    const search = document.getElementById("orderSearchInput").value.trim().toLowerCase();

    const counts = { all: state.orders.length };
    ORDER_STATUSES.forEach((s) => (counts[s] = 0));

    let totalRevenue = 0;
    let totalPaid = 0;
    let activeCount = 0;

    state.orders.forEach((o) => {
      if (counts[o.status] !== undefined) counts[o.status]++;
      if (o.status !== "Livré") activeCount++;
      const t = Number(o.total) || 0;
      const d = Math.min(t, Math.max(0, Number(o.deposit) || 0));
      totalRevenue += t;
      totalPaid += d;
    });

    const totalRemaining = Math.max(0, totalRevenue - totalPaid);

    document.getElementById("navActiveOrdersCount").textContent = activeCount;
    document.getElementById("kpiActiveOrders").textContent = activeCount;
    document.getElementById("kpiReadyOrders").textContent = `${counts["Prêt"]} prête(s) à livrer`;
    document.getElementById("kpiTotalRevenue").textContent = formatDZD(totalRevenue);
    document.getElementById("kpiTotalOrdersCount").textContent = `${state.orders.length} commande(s) au total`;
    document.getElementById("kpiTotalPaid").textContent = formatDZD(totalPaid);
    document.getElementById("kpiTotalRemaining").textContent = formatDZD(totalRemaining);

    document.querySelectorAll("#orderStatusFilters .filter-pill").forEach((btn) => {
      const st = btn.dataset.status;
      btn.classList.toggle("active", st === orderFilterStatus);
      const countEl = btn.querySelector(".count");
      if (countEl) countEl.textContent = counts[st] ?? 0;
    });

    const filtered = state.orders.filter((o) => {
      if (orderFilterStatus !== "all" && o.status !== orderFilterStatus) return false;
      if (!search) return true;
      return (
        o.number.toLowerCase().includes(search) ||
        o.clientName.toLowerCase().includes(search) ||
        (o.clientPhone || "").toLowerCase().includes(search) ||
        o.description.toLowerCase().includes(search)
      );
    });

    const tbody = document.getElementById("ordersTableBody");
    const emptyEl = document.getElementById("ordersEmptyState");

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    tbody.innerHTML = filtered
      .map((o) => {
        const total = Number(o.total) || 0;
        const deposit = Number(o.deposit) || 0;
        const remaining = Math.max(0, total - deposit);
        const statusOptions = ORDER_STATUSES.map(
          (st) => `<option value="${escapeHTML(st)}" ${o.status === st ? "selected" : ""}>${escapeHTML(st)}</option>`
        ).join("");

        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono);font-size:12.5px;">${escapeHTML(o.number)}</strong>
              <div class="muted-text">${formatDateFR(o.date)}${o.dueDate ? " → " + formatDateFR(o.dueDate) : ""}</div>
            </td>
            <td>
              <strong>${escapeHTML(o.clientName)}</strong>
              ${o.clientPhone ? `<div class="muted-text">${escapeHTML(o.clientPhone)}</div>` : ""}
            </td>
            <td style="max-width:290px;">
              <div>${escapeHTML(o.description)}</div>
              ${o.notes ? `<div class="muted-text">${escapeHTML(o.notes)}</div>` : ""}
            </td>
            <td>
              <select class="status-select" data-order-status="${escapeHTML(o.id)}" data-status="${escapeHTML(o.status)}">
                ${statusOptions}
              </select>
            </td>
            <td class="num"><strong>${formatDZD(total)}</strong></td>
            <td class="num">
              <input type="number" class="inline-deposit-input" min="0" step="100" value="${deposit}" data-order-deposit="${escapeHTML(o.id)}" title="Modifier l'acompte versé" />
            </td>
            <td class="num">
              ${
                remaining === 0
                  ? `<span class="pill pill-success">Soldé</span>`
                  : `<strong class="text-warning">${formatDZD(remaining)}</strong>`
              }
            </td>
            <td class="action-col">
              <button type="button" class="icon-btn" data-print-order="${escapeHTML(o.id)}" title="Imprimer Bon de commande">🖨️</button>
              <button type="button" class="icon-btn" data-edit-order="${escapeHTML(o.id)}" title="Modifier">✏️</button>
              <button type="button" class="icon-btn danger" data-delete-order="${escapeHTML(o.id)}" title="Supprimer">&times;</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function openOrderModal(order = null) {
    const clientSel = document.getElementById("orderClientSelect");
    clientSel.innerHTML =
      `<option value="">— Saisie manuelle —</option>` +
      state.clients.map((c) => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}</option>`).join("");

    if (order) {
      document.getElementById("orderModalTitle").textContent = `Modifier ${order.number}`;
      document.getElementById("orderEditId").value = order.id;
      clientSel.value = order.clientId || "";
      document.getElementById("orderClientName").value = order.clientName;
      document.getElementById("orderClientPhone").value = order.clientPhone || "";
      document.getElementById("orderStatus").value = order.status;
      document.getElementById("orderDescription").value = order.description;
      document.getElementById("orderTotal").value = order.total;
      document.getElementById("orderDeposit").value = order.deposit;
      document.getElementById("orderDueDate").value = order.dueDate || "";
      document.getElementById("orderNotes").value = order.notes || "";
    } else {
      document.getElementById("orderModalTitle").textContent = "Nouvelle commande";
      document.getElementById("orderEditId").value = "";
      document.getElementById("orderForm").reset();
      document.getElementById("orderStatus").value = "En attente";
      document.getElementById("orderDeposit").value = 0;
      document.getElementById("orderDueDate").value = addDaysISO(todayISO(), 2);
    }
    openModal("orderModal");
  }

  // =========================================================
  // GESTION DES CLIENTS
  // =========================================================
  function renderClients() {
    document.getElementById("navClientsCount").textContent = state.clients.length;
    const search = document.getElementById("clientSearchInput").value.trim().toLowerCase();

    const filtered = state.clients.filter((c) => {
      if (!search) return true;
      return (
        c.name.toLowerCase().includes(search) ||
        (c.phone || "").toLowerCase().includes(search) ||
        (c.address || "").toLowerCase().includes(search) ||
        (c.email || "").toLowerCase().includes(search)
      );
    });

    const tbody = document.getElementById("clientsTableBody");
    const emptyEl = document.getElementById("clientsEmptyState");

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    tbody.innerHTML = filtered
      .map((c) => {
        const clientOrders = state.orders.filter(
          (o) => o.clientId === c.id || (!o.clientId && o.clientName.toLowerCase() === c.name.toLowerCase())
        );
        const totalSpent = clientOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
        const totalDue = clientOrders.reduce(
          (acc, o) => acc + Math.max(0, (Number(o.total) || 0) - (Number(o.deposit) || 0)),
          0
        );

        return `
          <tr>
            <td>
              <strong>${escapeHTML(c.name)}</strong>
              ${c.notes ? `<div class="muted-text">${escapeHTML(c.notes)}</div>` : ""}
            </td>
            <td>
              <div>${escapeHTML(c.phone || "—")}</div>
              ${c.email ? `<div class="muted-text">${escapeHTML(c.email)}</div>` : ""}
            </td>
            <td>${escapeHTML(c.address || "—")}</td>
            <td class="num">${clientOrders.length}</td>
            <td class="num"><strong>${formatDZD(totalSpent)}</strong></td>
            <td class="num">
              ${totalDue > 0 ? `<strong class="text-warning">${formatDZD(totalDue)}</strong>` : `<span class="pill pill-success">0 DA</span>`}
            </td>
            <td class="action-col">
              <button type="button" class="btn btn-ghost btn-xs" data-quote-for-client="${escapeHTML(c.id)}">+ Devis</button>
              <button type="button" class="icon-btn" data-edit-client="${escapeHTML(c.id)}" title="Modifier">✏️</button>
              <button type="button" class="icon-btn danger" data-delete-client="${escapeHTML(c.id)}" title="Supprimer">&times;</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function openClientModal(client = null) {
    if (client) {
      document.getElementById("clientModalTitle").textContent = "Modifier le client";
      document.getElementById("clientEditId").value = client.id;
      document.getElementById("clientName").value = client.name;
      document.getElementById("clientPhone").value = client.phone || "";
      document.getElementById("clientEmail").value = client.email || "";
      document.getElementById("clientAddress").value = client.address || "";
      document.getElementById("clientNotes").value = client.notes || "";
    } else {
      document.getElementById("clientModalTitle").textContent = "Nouveau client";
      document.getElementById("clientEditId").value = "";
      document.getElementById("clientForm").reset();
    }
    openModal("clientModal");
  }

  // =========================================================
  // TARIFS & PARAMÈTRES SEDDIK DESIGN
  // =========================================================
  function renderTarifs() {
    document.querySelectorAll("[data-tarif-cat]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tarifCat === tarifFilterCat);
    });

    const filtered = state.tarifs.filter((t) => {
      if (tarifFilterCat === "all") return true;
      if (tarifFilterCat === "finition") return t.mode === "finition" || t.mode === "service";
      return t.mode === tarifFilterCat;
    });

    const modeLabels = {
      m2: "Au m²",
      quantite: "Série / Qté",
      finition: "Finition",
      service: "Forfait"
    };

    const tbody = document.getElementById("tarifsTableBody");
    tbody.innerHTML = filtered
      .map((t) => {
        let extra = "—";
        if (t.mode === "m2" && t.minM2 > 0) extra = `Min. facturé : ${t.minM2} m²`;
        if (t.mode === "quantite" && Array.isArray(t.tiers) && t.tiers.length > 0) {
          extra = t.tiers.map((tr) => `${tr.qty}→${formatDZD(tr.total)}`).join(" • ");
        }
        if (t.mode === "finition") {
          extra = t.scope === "m2" ? "Par m²" : t.scope === "m2_fixed" ? "Forfait / pièce" : "Forfait sur lot";
        }
        const priceSuffix = t.mode === "m2" || (t.mode === "finition" && t.scope === "m2") ? "/m²" : t.mode === "quantite" ? "/u" : "";

        return `
          <tr>
            <td><strong>${escapeHTML(t.name)}</strong></td>
            <td><span class="pill pill-muted">${escapeHTML(t.category)}</span></td>
            <td>${escapeHTML(modeLabels[t.mode] || t.mode)}</td>
            <td class="num"><strong>${formatDZD(t.price)}</strong>${priceSuffix}</td>
            <td class="muted-text" style="max-width:240px;">${escapeHTML(extra)}</td>
            <td class="action-col">
              <button type="button" class="icon-btn" data-edit-tarif="${escapeHTML(t.id)}" title="Modifier">✏️</button>
              <button type="button" class="icon-btn danger" data-delete-tarif="${escapeHTML(t.id)}" title="Supprimer">&times;</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function syncTarifModalFields() {
    const mode = document.getElementById("tarifMode").value;
    document.getElementById("tarifMinM2Group").classList.toggle("hidden", mode !== "m2");
    document.getElementById("tarifTiersGroup").classList.toggle("hidden", mode !== "quantite");
    document.getElementById("tarifFinishApplyGroup").classList.toggle("hidden", mode !== "finition");

    const label = document.getElementById("tarifPriceLabel");
    if (mode === "m2") label.textContent = "Prix au m² (DZD) *";
    else if (mode === "quantite") label.textContent = "Prix unitaire par défaut (DZD) *";
    else label.textContent = "Tarif HT (DZD) *";
  }

  function openTarifModal(tarif = null) {
    if (tarif) {
      document.getElementById("tarifModalTitle").textContent = "Modifier le tarif";
      document.getElementById("tarifEditId").value = tarif.id;
      document.getElementById("tarifName").value = tarif.name;
      document.getElementById("tarifMode").value = tarif.mode;
      document.getElementById("tarifCategory").value = tarif.category;
      document.getElementById("tarifPrice").value = tarif.price;
      document.getElementById("tarifMinM2").value = tarif.minM2 || 0;
      document.getElementById("tarifTiers").value = Array.isArray(tarif.tiers)
        ? tarif.tiers.map((tr) => `${tr.qty}:${tr.total}`).join(", ")
        : "";
      document.getElementById("tarifFinishScope").value = tarif.scope || "m2";
    } else {
      document.getElementById("tarifModalTitle").textContent = "Nouveau tarif";
      document.getElementById("tarifEditId").value = "";
      document.getElementById("tarifForm").reset();
      document.getElementById("tarifMode").value = "m2";
      document.getElementById("tarifMinM2").value = 0.5;
    }
    syncTarifModalFields();
    openModal("tarifModal");
  }

  function renderWorkshopSettings() {
    const ws = state.workshop;
    document.getElementById("sidebarWorkshopName").textContent = ws.name || "Seddik Design";
    document.getElementById("sidebarWorkshopTagline").textContent = ws.tagline || "Agence de publicité";
    document.getElementById("sidebarLogoContainer").innerHTML = renderLogoHTML(true);
    document.getElementById("settingsLogoPreview").innerHTML = renderLogoHTML(false);

    document.getElementById("wsName").value = ws.name || "";
    document.getElementById("wsTagline").value = ws.tagline || "";
    document.getElementById("wsManager").value = ws.manager || "";
    document.getElementById("wsSocials").value = ws.socials || "";
    document.getElementById("wsPhone").value = ws.phone || "";
    document.getElementById("wsEmail").value = ws.email || "";
    document.getElementById("wsAddress").value = ws.address || "";
    document.getElementById("wsRC").value = ws.rc || "";
    document.getElementById("wsNIF").value = ws.nif || "";
    document.getElementById("wsART").value = ws.art || "";
  }

  // =========================================================
  // RENDU GLOBAL & ÉVÉNEMENTS
  // =========================================================
  function renderAll() {
    renderWorkshopSettings();
    populateCalculatorSelects();
    renderActiveQuote();
    renderOrders();
    renderClients();
    renderTarifs();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("btnMobileMenu").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    // Mode calculateur
    document.querySelectorAll("[data-calc-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCalcMode = btn.dataset.calcMode;
        document.querySelectorAll("[data-calc-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("calcFieldsM2").classList.toggle("hidden", currentCalcMode !== "m2");
        document.getElementById("calcFieldsQty").classList.toggle("hidden", currentCalcMode !== "quantite");
        document.getElementById("calcFieldsFree").classList.toggle("hidden", currentCalcMode !== "libre");
        updateLiveEstimate();
      });
    });

    // Unité cm / m
    document.getElementById("m2UnitSelect").addEventListener("change", (e) => {
      const unit = e.target.value;
      document.querySelectorAll(".unit-label").forEach((el) => (el.textContent = unit));
      const wEl = document.getElementById("m2Width");
      const hEl = document.getElementById("m2Height");
      if (unit === "m") {
        wEl.value = (parseFloat(wEl.value || 200) / 100).toFixed(2);
        hEl.value = (parseFloat(hEl.value || 100) / 100).toFixed(2);
      } else {
        wEl.value = Math.round(parseFloat(wEl.value || 2) * 100);
        hEl.value = Math.round(parseFloat(hEl.value || 1) * 100);
      }
      updateLiveEstimate();
    });

    document.getElementById("m2ProductSelect").addEventListener("change", () => {
      syncSelectedM2Product();
      updateLiveEstimate();
    });

    document.getElementById("qtyProductSelect").addEventListener("change", () => {
      syncSelectedQtyProduct();
      updateLiveEstimate();
    });

    document.getElementById("qtyPackSelect").addEventListener("change", (e) => {
      const val = e.target.value;
      const prod = state.tarifs.find((t) => t.id === document.getElementById("qtyProductSelect").value);
      if (val !== "custom" && prod && Array.isArray(prod.tiers)) {
        const qty = parseInt(val, 10);
        const tier = prod.tiers.find((tr) => tr.qty === qty);
        if (tier) {
          document.getElementById("qtyAmount").value = tier.qty;
          document.getElementById("qtyUnitPrice").value = Number((tier.total / tier.qty).toFixed(2));
        }
      }
      updateLiveEstimate();
    });

    document.getElementById("qtyAmount").addEventListener("input", () => {
      const qty = parseInt(document.getElementById("qtyAmount").value, 10) || 1;
      const prod = state.tarifs.find((t) => t.id === document.getElementById("qtyProductSelect").value);
      document.getElementById("qtyPackSelect").value = "custom";
      applyTierPriceForAmount(prod, qty);
      updateLiveEstimate();
    });

    document.getElementById("freePresetSelect").addEventListener("change", (e) => {
      const svc = state.tarifs.find((t) => t.id === e.target.value);
      if (svc) {
        document.getElementById("freeTitle").value = svc.name;
        document.getElementById("freePrice").value = svc.price;
        document.getElementById("freeQty").value = 1;
      }
      updateLiveEstimate();
    });

    ["m2Width", "m2Height", "m2Qty", "m2CustomPrice", "m2FinishSelect", "qtyUnitPrice", "qtyOptionSelect", "freeTitle", "freeQty", "freePrice"].forEach(
      (id) => {
        document.getElementById(id).addEventListener("input", updateLiveEstimate);
        document.getElementById(id).addEventListener("change", updateLiveEstimate);
      }
    );

    // Ajout ligne
    document.getElementById("quoteItemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const draft = computeCurrentLineDraft();
      if (!draft.valid) {
        showToast("Veuillez vérifier les dimensions ou la désignation.", "warning");
        return;
      }
      state.activeQuote.items.push(draft.item);
      document.getElementById("itemNote").value = "";
      saveState();
      renderActiveQuote();
      showToast("Prestation ajoutée.");
    });

    // Suppression ligne
    document.getElementById("quoteLinesBody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-line]");
      if (!btn) return;
      state.activeQuote.items = state.activeQuote.items.filter((it) => it.id !== btn.dataset.removeLine);
      saveState();
      renderActiveQuote();
    });

    // Type de document (DEVIS / FACTURE PROFORMA)
    document.getElementById("quoteDocType").addEventListener("change", (e) => {
      const newType = e.target.value;
      state.activeQuote.docType = newType;
      const newPrefix = newType === "PROFORMA" ? "PRO" : "DEV";
      state.activeQuote.number = state.activeQuote.number.replace(/^(DEV|PRO)-/, `${newPrefix}-`);
      saveState();
      renderActiveQuote();
    });

    // Préréglages remise commerciale 0% / 5% / 10%
    document.querySelectorAll("[data-discount-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeQuote.discountType = "percent";
        state.activeQuote.discountValue = Number(btn.dataset.discountPreset) || 0;
        saveState();
        renderActiveQuote();
      });
    });

    // Client & options du devis
    document.getElementById("quoteClientSelect").addEventListener("change", (e) => {
      const c = state.clients.find((cl) => cl.id === e.target.value);
      state.activeQuote.clientId = c ? c.id : "";
      if (c) {
        state.activeQuote.clientName = c.name;
        state.activeQuote.clientPhone = c.phone || "";
      }
      saveState();
      renderActiveQuote();
    });

    const syncQuoteField = (elId, prop, isNum = false) => {
      const el = document.getElementById(elId);
      el.addEventListener("input", () => {
        state.activeQuote[prop] = isNum ? parseFloat(el.value) || 0 : el.value;
        saveState();
        renderActiveQuote();
      });
    };
    syncQuoteField("quoteClientName", "clientName");
    syncQuoteField("quoteClientPhone", "clientPhone");
    syncQuoteField("quoteDiscountValue", "discountValue", true);
    syncQuoteField("quoteValidity", "validityDays", true);
    syncQuoteField("quoteDepositPercent", "depositPercent", true);
    syncQuoteField("quoteNotes", "notes");

    document.getElementById("quoteDiscountType").addEventListener("change", (e) => {
      state.activeQuote.discountType = e.target.value;
      saveState();
      renderActiveQuote();
    });
    document.getElementById("quoteTvaRate").addEventListener("change", (e) => {
      state.activeQuote.tvaRate = Number(e.target.value) || 0;
      saveState();
      renderActiveQuote();
    });
    document.getElementById("convertOrderDeposit").addEventListener("input", (e) => {
      e.target.dataset.userEdited = e.target.value !== "" ? "1" : "";
    });

    // Sauvegarder, nouveau document, imprimer PDF, convertir en commande
    document.getElementById("btnSaveQuote").addEventListener("click", () => {
      if (state.activeQuote.items.length === 0) {
        showToast("Ajoutez au moins un article avant de sauvegarder.", "warning");
        return;
      }
      const copy = JSON.parse(JSON.stringify(state.activeQuote));
      const idx = state.quotes.findIndex((q) => q.id === copy.id);
      if (idx >= 0) {
        state.quotes[idx] = copy;
      } else {
        state.quotes.unshift(copy);
        state.counters.quote++;
      }
      saveState();
      renderSavedQuotesList();
      showToast(`${copy.number} sauvegardé.`);
    });

    document.getElementById("btnNewQuote").addEventListener("click", () => {
      const docType = document.getElementById("quoteDocType").value || "DEVIS";
      state.activeQuote = createEmptyQuote(state.counters.quote, docType);
      document.getElementById("convertOrderDeposit").value = "";
      document.getElementById("convertOrderDeposit").dataset.userEdited = "";
      saveState();
      renderActiveQuote();
      showToast("Nouveau document prêt.");
    });

    document.getElementById("savedQuotesList").addEventListener("click", (e) => {
      const loadBtn = e.target.closest("[data-load-quote]");
      if (loadBtn) {
        const found = state.quotes.find((q) => q.id === loadBtn.dataset.loadQuote);
        if (found) {
          state.activeQuote = JSON.parse(JSON.stringify(found));
          saveState();
          renderActiveQuote();
          showToast(`${found.number} chargé.`);
        }
        return;
      }
      const delBtn = e.target.closest("[data-delete-quote]");
      if (delBtn) {
        state.quotes = state.quotes.filter((q) => q.id !== delBtn.dataset.deleteQuote);
        saveState();
        renderSavedQuotesList();
      }
    });

    document.getElementById("btnPrintQuote").addEventListener("click", () => {
      printQuoteDocument(state.activeQuote);
    });

    document.getElementById("btnConvertToOrder").addEventListener("click", () => {
      const q = state.activeQuote;
      if (q.items.length === 0) {
        showToast("Le document est vide. Ajoutez des articles avant de créer une commande.", "warning");
        return;
      }
      const totals = calculateQuoteTotals(q);
      const depositRaw = document.getElementById("convertOrderDeposit").value;
      const deposit = depositRaw !== "" ? Math.max(0, Number(depositRaw) || 0) : 0;

      let clientId = q.clientId || "";
      const clientName = (q.clientName || "").trim() || "Client passager";
      if (!clientId && q.clientName.trim()) {
        const newClient = {
          id: uid("cli"),
          name: clientName,
          phone: q.clientPhone || "",
          email: "",
          address: "",
          notes: ""
        };
        state.clients.unshift(newClient);
        clientId = newClient.id;
      }

      const order = {
        id: uid("ord"),
        number: formatDocNumber("CMD", state.counters.order++),
        date: todayISO(),
        dueDate: addDaysISO(todayISO(), 2),
        clientId,
        clientName,
        clientPhone: q.clientPhone || "",
        description: q.items.map((it) => `${it.title} (${it.qtyLabel})`).join(" + "),
        status: "En attente",
        total: totals.grandTotal,
        deposit: Math.min(totals.grandTotal, deposit),
        notes: `Issu du ${q.number}`
      };
      state.orders.unshift(order);

      if (!state.quotes.some((sq) => sq.id === q.id)) {
        state.quotes.unshift(JSON.parse(JSON.stringify(q)));
        state.counters.quote++;
      }
      state.activeQuote = createEmptyQuote(state.counters.quote, q.docType || "DEVIS");
      document.getElementById("convertOrderDeposit").value = "";
      document.getElementById("convertOrderDeposit").dataset.userEdited = "";

      saveState();
      renderAll();
      switchTab("commandes");
      showToast(`Commande ${order.number} créée avec succès !`);
    });

    // =========================================================
    // COMMANDES
    // =========================================================
    document.getElementById("orderStatusFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      orderFilterStatus = btn.dataset.status;
      renderOrders();
    });
    document.getElementById("orderSearchInput").addEventListener("input", renderOrders);
    document.getElementById("btnNewOrderModal").addEventListener("click", () => openOrderModal(null));

    document.getElementById("ordersTableBody").addEventListener("change", (e) => {
      const statusSel = e.target.closest("[data-order-status]");
      if (statusSel) {
        const order = state.orders.find((o) => o.id === statusSel.dataset.orderStatus);
        if (order) {
          order.status = statusSel.value;
          statusSel.dataset.status = statusSel.value;
          saveState();
          renderOrders();
          showToast(`${order.number} → ${order.status}`);
        }
        return;
      }

      const depInput = e.target.closest("[data-order-deposit]");
      if (depInput) {
        const order = state.orders.find((o) => o.id === depInput.dataset.orderDeposit);
        if (order) {
          order.deposit = Math.max(0, Number(depInput.value) || 0);
          saveState();
          renderOrders();
          renderClients();
          showToast(`Acompte mis à jour pour ${order.number}.`);
        }
      }
    });

    document.getElementById("ordersTableBody").addEventListener("click", (e) => {
      const printBtn = e.target.closest("[data-print-order]");
      if (printBtn) {
        const order = state.orders.find((o) => o.id === printBtn.dataset.printOrder);
        if (order) printOrderReceipt(order);
        return;
      }
      const editBtn = e.target.closest("[data-edit-order]");
      if (editBtn) {
        const order = state.orders.find((o) => o.id === editBtn.dataset.editOrder);
        if (order) openOrderModal(order);
        return;
      }
      const delBtn = e.target.closest("[data-delete-order]");
      if (delBtn) {
        const order = state.orders.find((o) => o.id === delBtn.dataset.deleteOrder);
        if (order && confirm(`Supprimer la commande ${order.number} (${order.clientName}) ?`)) {
          state.orders = state.orders.filter((o) => o.id !== order.id);
          saveState();
          renderOrders();
          renderClients();
          showToast("Commande supprimée.", "warning");
        }
      }
    });

    document.getElementById("orderClientSelect").addEventListener("change", (e) => {
      const c = state.clients.find((cl) => cl.id === e.target.value);
      if (c) {
        document.getElementById("orderClientName").value = c.name;
        document.getElementById("orderClientPhone").value = c.phone || "";
      }
    });

    document.getElementById("orderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("orderEditId").value;
      const data = {
        clientId: document.getElementById("orderClientSelect").value || "",
        clientName: document.getElementById("orderClientName").value.trim(),
        clientPhone: document.getElementById("orderClientPhone").value.trim(),
        status: document.getElementById("orderStatus").value,
        description: document.getElementById("orderDescription").value.trim(),
        total: Math.max(0, Number(document.getElementById("orderTotal").value) || 0),
        deposit: Math.max(0, Number(document.getElementById("orderDeposit").value) || 0),
        dueDate: document.getElementById("orderDueDate").value,
        notes: document.getElementById("orderNotes").value.trim()
      };

      if (editId) {
        const existing = state.orders.find((o) => o.id === editId);
        if (existing) Object.assign(existing, data);
        showToast("Commande modifiée.");
      } else {
        const newOrder = {
          id: uid("ord"),
          number: formatDocNumber("CMD", state.counters.order++),
          date: todayISO(),
          ...data
        };
        state.orders.unshift(newOrder);
        showToast(`Commande ${newOrder.number} ajoutée.`);
      }
      saveState();
      closeModals();
      renderOrders();
      renderClients();
    });

    // =========================================================
    // CLIENTS
    // =========================================================
    document.getElementById("clientSearchInput").addEventListener("input", renderClients);
    document.getElementById("btnNewClientModal").addEventListener("click", () => openClientModal(null));

    document.getElementById("clientsTableBody").addEventListener("click", (e) => {
      const quoteBtn = e.target.closest("[data-quote-for-client]");
      if (quoteBtn) {
        const c = state.clients.find((cl) => cl.id === quoteBtn.dataset.quoteForClient);
        if (c) {
          state.activeQuote.clientId = c.id;
          state.activeQuote.clientName = c.name;
          state.activeQuote.clientPhone = c.phone || "";
          saveState();
          renderActiveQuote();
          switchTab("devis");
          showToast(`Document préparé pour ${c.name}.`);
        }
        return;
      }
      const editBtn = e.target.closest("[data-edit-client]");
      if (editBtn) {
        const c = state.clients.find((cl) => cl.id === editBtn.dataset.editClient);
        if (c) openClientModal(c);
        return;
      }
      const delBtn = e.target.closest("[data-delete-client]");
      if (delBtn) {
        const c = state.clients.find((cl) => cl.id === delBtn.dataset.deleteClient);
        if (c && confirm(`Supprimer le client « ${c.name} » ?`)) {
          state.clients = state.clients.filter((cl) => cl.id !== c.id);
          saveState();
          renderClients();
          renderActiveQuote();
          showToast("Client supprimé.", "warning");
        }
      }
    });

    document.getElementById("clientForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("clientEditId").value;
      const data = {
        name: document.getElementById("clientName").value.trim(),
        phone: document.getElementById("clientPhone").value.trim(),
        email: document.getElementById("clientEmail").value.trim(),
        address: document.getElementById("clientAddress").value.trim(),
        notes: document.getElementById("clientNotes").value.trim()
      };
      if (editId) {
        const existing = state.clients.find((c) => c.id === editId);
        if (existing) Object.assign(existing, data);
        showToast("Fiche client mise à jour.");
      } else {
        state.clients.unshift({ id: uid("cli"), ...data });
        showToast("Client ajouté.");
      }
      saveState();
      closeModals();
      renderClients();
      renderActiveQuote();
    });

    // =========================================================
    // TARIFS, LOGO & PARAMÈTRES SEDDIK DESIGN
    // =========================================================
    document.querySelectorAll("[data-tarif-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tarifFilterCat = btn.dataset.tarifCat;
        renderTarifs();
      });
    });

    document.getElementById("btnNewTarifModal").addEventListener("click", () => openTarifModal(null));
    document.getElementById("tarifMode").addEventListener("change", syncTarifModalFields);

    document.getElementById("tarifsTableBody").addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-tarif]");
      if (editBtn) {
        const t = state.tarifs.find((item) => item.id === editBtn.dataset.editTarif);
        if (t) openTarifModal(t);
        return;
      }
      const delBtn = e.target.closest("[data-delete-tarif]");
      if (delBtn) {
        const t = state.tarifs.find((item) => item.id === delBtn.dataset.deleteTarif);
        if (t && confirm(`Supprimer le tarif « ${t.name} » ?`)) {
          state.tarifs = state.tarifs.filter((item) => item.id !== t.id);
          saveState();
          renderTarifs();
          populateCalculatorSelects();
          showToast("Tarif supprimé.", "warning");
        }
      }
    });

    document.getElementById("tarifForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("tarifEditId").value;
      const mode = document.getElementById("tarifMode").value;
      const rawTiers = document.getElementById("tarifTiers").value.trim();

      let parsedTiers = [];
      if (mode === "quantite" && rawTiers) {
        parsedTiers = rawTiers
          .split(",")
          .map((pair) => {
            const [qStr, pStr] = pair.split(":").map((s) => s.trim());
            const qty = parseInt(qStr, 10);
            const total = parseFloat(pStr);
            return qty > 0 && total >= 0 ? { qty, total } : null;
          })
          .filter(Boolean)
          .sort((a, b) => a.qty - b.qty);
      }

      const data = {
        name: document.getElementById("tarifName").value.trim(),
        mode,
        category: document.getElementById("tarifCategory").value.trim(),
        price: Math.max(0, parseFloat(document.getElementById("tarifPrice").value) || 0),
        minM2: mode === "m2" ? Math.max(0, parseFloat(document.getElementById("tarifMinM2").value) || 0) : 0,
        tiers: mode === "quantite" ? parsedTiers : undefined,
        scope: mode === "finition" ? document.getElementById("tarifFinishScope").value : undefined
      };

      if (editId) {
        const existing = state.tarifs.find((t) => t.id === editId);
        if (existing) Object.assign(existing, data);
        showToast("Tarif mis à jour.");
      } else {
        state.tarifs.push({ id: uid("tar"), ...data });
        showToast("Nouveau tarif ajouté.");
      }
      saveState();
      closeModals();
      renderTarifs();
      populateCalculatorSelects();
    });

    // Importation / changement du logo depuis le téléphone
    document.getElementById("inputLogoUpload").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        showToast("Image trop lourde (max 2 Mo recommandés).", "warning");
        e.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.workshop.logoDataUrl = reader.result;
        saveState();
        renderWorkshopSettings();
        showToast("Logo Seddik Design mis à jour !");
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });

    document.getElementById("btnResetLogo").addEventListener("click", () => {
      state.workshop.logoDataUrl = "";
      saveState();
      renderWorkshopSettings();
      showToast("Logo réinitialisé (./logo.png ou monogramme).");
    });

    document.getElementById("workshopSettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.workshop = {
        ...state.workshop,
        name: document.getElementById("wsName").value.trim() || "Seddik Design",
        tagline: document.getElementById("wsTagline").value.trim(),
        manager: document.getElementById("wsManager").value.trim(),
        socials: document.getElementById("wsSocials").value.trim(),
        phone: document.getElementById("wsPhone").value.trim(),
        email: document.getElementById("wsEmail").value.trim(),
        address: document.getElementById("wsAddress").value.trim(),
        rc: document.getElementById("wsRC").value.trim(),
        nif: document.getElementById("wsNIF").value.trim(),
        art: document.getElementById("wsART").value.trim()
      };
      saveState();
      renderWorkshopSettings();
      showToast("Informations Seddik Design enregistrées.");
    });

    document.getElementById("btnResetDemoData").addEventListener("click", () => {
      if (confirm("Réinitialiser l'application avec les tarifs et informations officielles Seddik Design ?")) {
        state = createDefaultState();
        state.activeQuote = createEmptyQuote(state.counters.quote);
        saveState();
        renderAll();
        showToast("Configuration officielle Seddik Design restaurée.");
      }
    });

    // Export / Import JSON
    document.getElementById("btnExportBackup").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `seddik-design-sauvegarde-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Sauvegarde JSON téléchargée.");
    });

    document.getElementById("inputImportBackup").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!imported.tarifs || !imported.orders || !imported.clients) {
            throw new Error("Format invalide");
          }
          state = imported;
          if (!state.activeQuote) state.activeQuote = createEmptyQuote(state.counters?.quote || 1);
          saveState();
          renderAll();
          showToast("Sauvegarde importée avec succès !");
        } catch {
          showToast("Fichier JSON invalide.", "warning");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Fermeture modales
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeModals);
    });
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModals();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModals();
    });
  }

  bindEvents();
  renderAll();
})();
