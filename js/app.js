/**
 * ROC van Amsterdam & ROC van Flevoland — Onderwijsgames Dashboard
 * Navigatie op MBO College -> Opleiding/KD én direct zoeken/kiezen op KD,
 * inclusief live voorbeeldspeler, 1-klik kopieerknoppen en Canvas-uitleg.
 */

(function () {
  "use strict";

  const categories = window.GAME_CATEGORIES || [];
  const games = window.GAMES_CATALOG || [];
  const colleges = window.MBO_COLLEGES || [];
  const allKds = window.ALL_KDS_CATALOG || [];

  // Indexeer games per KD-code
  const gamesByKd = new Map();
  games.forEach((g) => {
    if (!g.kdCode) return;
    if (!gamesByKd.has(g.kdCode)) {
      gamesByKd.set(g.kdCode, []);
    }
    gamesByKd.get(g.kdCode).push(g);
  });

  const kdByCode = new Map();
  allKds.forEach((kd) => {
    kdByCode.set(kd.code, kd);
  });

  const collegeById = new Map();
  colleges.forEach((c) => {
    collegeById.set(c.id, c);
  });

  const state = {
    viewMode: "colleges",        // "colleges" | "all-games"
    rocFilter: "all",            // "all" | "rocva" | "rocvf"
    activeCollege: null,         // bijv. "airport", "westpoort"
    collegeKdStatus: "all",      // "all" | "playable" | "upcoming"
    collegeLocalQuery: "",       // filter binnen gekozen college
    collegeExpandGames: false,   // toon binnen college alle games direct uitgeklapt
    activeCategory: "all",
    activeKd: "all",
    searchQuery: "",
    selectedModules: {},
    playerGameId: null,
    guideGameId: null,
    playerTriggerEl: null,
    guideTriggerEl: null,
    zoomTriggerEl: null,
    lastCopyTriggerEl: null,
    zoomIndex: -1,
    toastTimer: null
  };

  games.forEach((game) => {
    if (game.modules && game.modules.length > 0) {
      state.selectedModules[game.id] = game.modules[0].id;
    }
  });

  // DOM-referenties
  const els = {
    brandHomeLink: document.getElementById("brand-home-link"),
    headerCollegesBtn: document.getElementById("header-colleges-btn"),
    heroSection: document.getElementById("hero-section"),
    statCollegesCount: document.getElementById("stat-colleges-count"),
    statKdsCount: document.getElementById("stat-kds-count"),
    statGamesCount: document.getElementById("stat-games-count"),
    statModulesCount: document.getElementById("stat-modules-count"),
    modeAllGamesCount: document.getElementById("mode-all-games-count"),

    modeBtnColleges: document.getElementById("mode-btn-colleges"),
    modeBtnAllGames: document.getElementById("mode-btn-all-games"),
    kdSearchForm: document.getElementById("kd-search-form"),
    searchInput: document.getElementById("game-search-input"),
    searchClear: document.getElementById("game-search-clear"),
    searchSubmitBtn: document.getElementById("kd-search-submit-btn"),
    autocompleteList: document.getElementById("kd-autocomplete-list"),
    kdFilterSelect: document.getElementById("kd-filter-select"),
    categoryTabsWrap: document.getElementById("category-tabs-wrap"),
    categoryTabs: document.getElementById("category-tabs"),

    filterStatus: document.getElementById("filter-status"),
    filterStatusText: document.getElementById("filter-status-text"),
    filterStatusReset: document.getElementById("filter-status-reset"),

    viewContextHeader: document.getElementById("view-context-header"),
    gamesGrid: document.getElementById("games-grid"),

    // Live Speler Modal
    playerBackdrop: document.getElementById("player-modal-backdrop"),
    playerDialog: document.getElementById("player-dialog"),
    playerTitle: document.getElementById("player-modal-title"),
    playerTabsBar: document.getElementById("player-tabs-bar"),
    playerReloadBtn: document.getElementById("player-reload-btn"),
    playerCopyLinkBtn: document.getElementById("player-copy-link-btn"),
    playerCopyEmbedBtn: document.getElementById("player-copy-embed-btn"),
    playerCanvasGuideBtn: document.getElementById("player-canvas-guide-btn"),
    playerFullscreenBtn: document.getElementById("player-fullscreen-btn"),
    playerFullscreenLabel: document.getElementById("player-fullscreen-label"),
    playerNewTabLink: document.getElementById("player-newtab-link"),
    playerCloseBtn: document.getElementById("player-close-btn"),
    playerIframe: document.getElementById("player-iframe"),
    playerLoader: document.getElementById("player-loader"),

    // Canvas Handleiding & Embed Modal
    guideBackdrop: document.getElementById("guide-modal-backdrop"),
    guideDialog: document.getElementById("guide-dialog"),
    guideBody: document.getElementById("guide-body"),
    guideHeaderOpenBtn: document.getElementById("open-canvas-guide-btn"),
    guideStepsOpenBtn: document.getElementById("steps-open-guide-btn"),
    guideCloseBtn: document.getElementById("guide-close-btn"),
    guideFooterCloseBtn: document.getElementById("guide-footer-close-btn"),
    guideGameBox: document.getElementById("guide-selected-game-box"),
    guideGameTitle: document.getElementById("guide-game-title"),
    guideModuleSelectWrap: document.getElementById("guide-module-select-wrap"),
    guideModuleSelect: document.getElementById("guide-module-select"),
    guideTeacherTip: document.getElementById("guide-teacher-tip"),
    guideCopyLinkBtn: document.getElementById("guide-copy-link-btn"),
    guideCopyEmbedBtn: document.getElementById("guide-copy-embed-btn"),
    guideCodePreview: document.getElementById("guide-code-preview"),

    // Schermafbeelding Vergroten Modal (Lightbox)
    zoomBackdrop: document.getElementById("image-zoom-backdrop"),
    zoomDialog: document.getElementById("image-zoom-dialog"),
    zoomImg: document.getElementById("image-zoom-img"),
    zoomCaption: document.getElementById("image-zoom-caption"),
    zoomCounter: document.getElementById("image-zoom-counter"),
    zoomPrevBtn: document.getElementById("image-zoom-prev-btn"),
    zoomNextBtn: document.getElementById("image-zoom-next-btn"),
    zoomCloseBtn: document.getElementById("image-zoom-close-btn"),

    // Toast
    toast: document.getElementById("copy-toast"),
    toastMessage: document.getElementById("copy-toast-message"),
    toastHelpBtn: document.getElementById("copy-toast-help-btn")
  };

  const ICONS = {
    play: '<svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true"><path d="M6.3 3.84A1.5 1.5 0 0 0 4 5.11v9.78a1.5 1.5 0 0 0 2.3 1.27l7.74-4.89a1.5 1.5 0 0 0 0-2.54L6.3 3.84Z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getGameById(gameId) {
    return games.find((g) => g.id === gameId) || null;
  }

  function getModule(game, moduleId) {
    if (!game || !game.modules || game.modules.length === 0) return null;
    const id = moduleId || state.selectedModules[game.id];
    return game.modules.find((m) => m.id === id) || game.modules[0];
  }

  function getGamesForKd(kdCode, preferredCollegeObj) {
    const list = (gamesByKd.get(kdCode) || []).slice();
    if (preferredCollegeObj && list.length > 1) {
      const cName = preferredCollegeObj.name.toLowerCase();
      list.sort((a, b) => {
        const aOwn = (a.college || "").toLowerCase().includes(cName) ? 0 : 1;
        const bOwn = (b.college || "").toLowerCase().includes(cName) ? 0 : 1;
        return aOwn - bOwn;
      });
    }
    return list;
  }

  function getCollegeStats(college) {
    let playableKdCount = 0;
    let totalModulesCount = 0;
    const seenGameIds = new Set();

    (college.kds || []).forEach((kd) => {
      const kdGames = gamesByKd.get(kd.code) || [];
      if (kdGames.length > 0) {
        playableKdCount += 1;
        kdGames.forEach((g) => {
          if (!seenGameIds.has(g.id)) {
            seenGameIds.add(g.id);
            totalModulesCount += (g.modules && g.modules.length) || 0;
          }
        });
      }
    });

    return {
      totalKds: (college.kds || []).length,
      playableKdCount,
      upcomingKdCount: (college.kds || []).length - playableKdCount,
      playableCollections: seenGameIds.size,
      totalModulesCount
    };
  }

  // ==========================================================================
  // URL-synchronisatie & Browsergeschiedenis (Back / Forward)
  // ==========================================================================

  function buildUrlFromState() {
    const url = new URL(window.location.href);
    url.searchParams.delete("college");
    url.searchParams.delete("kd");
    url.searchParams.delete("weergave");
    url.searchParams.delete("vak");
    url.searchParams.delete("zoek");

    if (state.activeCollege) {
      url.searchParams.set("college", state.activeCollege);
    }
    if (state.activeKd && state.activeKd !== "all") {
      url.searchParams.set("kd", state.activeKd);
    }
    if (state.viewMode === "all-games" && !state.activeCollege && state.activeKd === "all") {
      url.searchParams.set("weergave", "games");
    }
    if (state.activeCategory && state.activeCategory !== "all") {
      url.searchParams.set("vak", state.activeCategory);
    }
    const q = state.searchQuery.trim();
    if (q) {
      url.searchParams.set("zoek", q);
    }
    return url.toString();
  }

  function syncUrlParams(pushHistory) {
    if (!window.history) return;
    const nextUrl = buildUrlFromState();
    if (pushHistory && window.history.pushState && nextUrl !== window.location.href) {
      window.history.pushState(null, "", nextUrl);
    } else if (window.history.replaceState) {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function readStateFromUrl(openInitialPlayer) {
    const params = new URLSearchParams(window.location.search);

    state.activeCollege = null;
    state.activeKd = "all";
    state.activeCategory = "all";
    state.searchQuery = "";
    state.viewMode = "colleges";
    state.collegeKdStatus = "all";
    state.collegeLocalQuery = "";
    state.collegeExpandGames = false;

    const colParam = params.get("college");
    if (colParam && collegeById.has(colParam)) {
      state.activeCollege = colParam;
    }

    const weergave = params.get("weergave");
    const vak = params.get("vak");
    if (weergave === "games" || (vak && categories.some((c) => c.id === vak))) {
      state.viewMode = "all-games";
    }
    if (vak && categories.some((c) => c.id === vak)) {
      state.activeCategory = vak;
    }

    const kd = params.get("kd");
    if (kd && (kdByCode.has(kd) || gamesByKd.has(kd))) {
      state.activeKd = kd;
    }

    const zoek = params.get("zoek");
    if (zoek) {
      state.searchQuery = zoek;
    }

    if (els.searchInput) els.searchInput.value = state.searchQuery;
    if (els.searchClear) els.searchClear.classList.toggle("visible", state.searchQuery.length > 0);
    if (els.kdFilterSelect) {
      els.kdFilterSelect.value = kdByCode.has(state.activeKd) ? state.activeKd : "all";
      els.kdFilterSelect.classList.toggle("is-filtered", state.activeKd !== "all");
    }

    if (openInitialPlayer) {
      const openGame = params.get("game");
      const openMod = params.get("module");
      if (openGame && getGameById(openGame)) {
        window.setTimeout(() => openPlayerModal(openGame, openMod), 100);
      }
    }
  }

  function updateHeroStats() {
    if (els.statCollegesCount) {
      els.statCollegesCount.textContent = String(colleges.length);
    }
    if (els.statKdsCount) {
      els.statKdsCount.textContent = String(allKds.length);
    }
    if (els.statGamesCount) {
      els.statGamesCount.textContent = String(games.length);
    }
    if (els.modeAllGamesCount) {
      els.modeAllGamesCount.textContent = String(games.length);
    }
    if (els.statModulesCount) {
      const totalItems = games.reduce(
        (sum, g) => sum + ((g.modules && g.modules.length) || 0),
        0
      );
      els.statModulesCount.textContent = String(totalItems);
    }
  }

  // ==========================================================================
  // Klembord & Toast
  // ==========================================================================

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback hieronder
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function flashButtonCopied(buttonEl, copiedLabel) {
    if (!buttonEl) return;
    if (!buttonEl.dataset.origHtml) {
      buttonEl.dataset.origHtml = buttonEl.innerHTML;
    }
    clearTimeout(Number(buttonEl.dataset.copyTimer || 0));
    buttonEl.classList.add("copied");
    buttonEl.innerHTML = `${ICONS.check}<span>${escapeHtml(copiedLabel)}</span>`;
    const timer = window.setTimeout(() => {
      buttonEl.classList.remove("copied");
      if (buttonEl.dataset.origHtml) {
        buttonEl.innerHTML = buttonEl.dataset.origHtml;
      }
    }, 2200);
    buttonEl.dataset.copyTimer = String(timer);
  }

  function showToast(message, gameIdForHelp, moduleIdForHelp, triggerEl) {
    if (!els.toast || !els.toastMessage) return;
    clearTimeout(state.toastTimer);
    els.toastMessage.textContent = message;

    const guideAlreadyOpen = Boolean(
      els.guideBackdrop && els.guideBackdrop.classList.contains("open")
    );

    if (els.toastHelpBtn) {
      if (gameIdForHelp && !guideAlreadyOpen) {
        els.toastHelpBtn.style.display = "inline-block";
        els.toastHelpBtn.dataset.gameId = gameIdForHelp;
        els.toastHelpBtn.dataset.moduleId = moduleIdForHelp || "";
        state.lastCopyTriggerEl = triggerEl || document.activeElement;
      } else {
        els.toastHelpBtn.style.display = "none";
        els.toastHelpBtn.dataset.gameId = "";
        els.toastHelpBtn.dataset.moduleId = "";
      }
    }

    els.toast.classList.add("visible");
    state.toastTimer = window.setTimeout(
      () => {
        els.toast.classList.remove("visible");
      },
      gameIdForHelp ? 6200 : 4200
    );
  }

  // ==========================================================================
  // KD-Kiezer, Categorie-Tabs & Live KD-Autocomplete
  // ==========================================================================

  function renderCategoryTabs() {
    if (!els.categoryTabs) return;
    els.categoryTabs.innerHTML = categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? games.length
            : games.filter((g) => g.category === cat.id).length;
        const isActive = state.activeCategory === cat.id;
        return `
          <button
            type="button"
            class="cat-tab ${isActive ? "active" : ""}"
            id="cat-tab-${escapeHtml(cat.id)}"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${isActive ? "true" : "false"}">
            <span>${escapeHtml(cat.label)}</span>
            <span class="cat-count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderKdSelect() {
    if (!els.kdFilterSelect) return;

    const playableList = [];
    const upcomingList = [];

    allKds.forEach((kd) => {
      const kdGames = gamesByKd.get(kd.code) || [];
      if (kdGames.length > 0) {
        const modCount = kdGames.reduce(
          (s, g) => s + ((g.modules && g.modules.length) || 0),
          0
        );
        playableList.push({ kd, modCount });
      } else {
        upcomingList.push({ kd });
      }
    });

    const playableOpts = playableList
      .map(
        ({ kd, modCount }) =>
          `<option value="${escapeHtml(kd.code)}">${escapeHtml(kd.label)} (${modCount} games)</option>`
      )
      .join("");

    const upcomingOpts = upcomingList
      .map(
        ({ kd }) =>
          `<option value="${escapeHtml(kd.code)}">${escapeHtml(kd.label)} (binnenkort)</option>`
      )
      .join("");

    els.kdFilterSelect.innerHTML = [
      `<option value="all">Of kies direct een KD uit de lijst (${allKds.length} KD's)...</option>`,
      `<optgroup label="Direct speelbaar (${playableList.length} KD's &amp; keuzedelen)">${playableOpts}</optgroup>`,
      `<optgroup label="In ontwikkeling — Binnenkort beschikbaar (${upcomingList.length} KD's)">${upcomingOpts}</optgroup>`
    ].join("");

    els.kdFilterSelect.value = kdByCode.has(state.activeKd) ? state.activeKd : "all";
    els.kdFilterSelect.classList.toggle("is-filtered", state.activeKd !== "all");
  }

  function getKdAutocompleteSuggestions(rawQuery) {
    const q = (rawQuery || "").trim().toLowerCase();

    if (!q) {
      // Toon een selectie populaire direct speelbare KD's wanneer het zoekveld leeg geopend wordt
      const featuredCodes = ["23458", "23318", "23311", "23438", "23294", "23324", "23405", "23441"];
      return featuredCodes
        .map((c) => kdByCode.get(c))
        .filter(Boolean);
    }

    const cleanCodeQuery = q.replace(/^kd[\s\-:]*/i, "").trim();
    const terms = q.split(/\s+/).filter(Boolean);

    const scored = [];
    allKds.forEach((kd) => {
      const kdGames = gamesByKd.get(kd.code) || [];
      const isPlayable = kdGames.length > 0;
      const codeLower = kd.code.toLowerCase();
      const titleLower = kd.title.toLowerCase();
      const labelLower = kd.label.toLowerCase();
      const collegeNames = (kd.colleges || []).map((c) => c.name.toLowerCase()).join(" ");
      const gameText = kdGames
        .map((g) => `${g.title} ${g.keywords || ""} ${g.categoryLabel || ""}`)
        .join(" ")
        .toLowerCase();

      const haystack = `${codeLower} ${titleLower} ${labelLower} ${collegeNames} ${gameText}`;
      if (!terms.every((t) => haystack.includes(t))) return;

      let score = isPlayable ? 40 : 0;
      if (codeLower === cleanCodeQuery) score += 200;
      else if (codeLower.startsWith(cleanCodeQuery)) score += 120;
      if (titleLower.startsWith(q)) score += 90;
      else if (titleLower.includes(q)) score += 50;

      scored.push({ kd, score });
    });

    scored.sort((a, b) => b.score - a.score || a.kd.label.localeCompare(b.kd.label, "nl"));
    return scored.slice(0, 9).map((item) => item.kd);
  }

  function renderAutocomplete(forceOpen) {
    if (!els.autocompleteList || !els.searchInput) return;
    const q = els.searchInput.value.trim();
    if (!forceOpen && !q) {
      els.autocompleteList.hidden = true;
      return;
    }

    const suggestions = getKdAutocompleteSuggestions(q);
    if (suggestions.length === 0) {
      els.autocompleteList.hidden = true;
      return;
    }

    const headerText = q
      ? `Snel naar kwalificatiedossier (${suggestions.length})`
      : "Direct speelbare kwalificatiedossiers (suggesties)";

    const rowsHtml = suggestions
      .map((kd) => {
        const kdGames = gamesByKd.get(kd.code) || [];
        const isPlayable = kdGames.length > 0;
        const modCount = kdGames.reduce((s, g) => s + ((g.modules && g.modules.length) || 0), 0);
        const collegesLabel = kd.isCollegeWide
          ? "Alle 12 MBO Colleges"
          : (kd.colleges || []).map((c) => c.shortName).join(", ");
        const pillHtml = isPlayable
          ? `<span class="kd-ac-pill is-playable">✓ ${modCount} games</span>`
          : `<span class="kd-ac-pill is-upcoming">Binnenkort</span>`;

        return `
          <button
            type="button"
            role="option"
            class="kd-ac-item"
            data-ac-kd="${escapeHtml(kd.code)}">
            <img src="${escapeHtml(kd.image)}" alt="" class="kd-ac-thumb" width="50" height="34" loading="lazy">
            <span class="kd-ac-info">
              <span class="kd-ac-title">${escapeHtml(kd.label)}</span>
              <span class="kd-ac-sub">MBO College: ${escapeHtml(collegesLabel)}</span>
            </span>
            ${pillHtml}
          </button>
        `;
      })
      .join("");

    els.autocompleteList.innerHTML = `<div class="kd-ac-header">${escapeHtml(headerText)}</div>${rowsHtml}`;
    els.autocompleteList.hidden = false;
  }

  function closeAutocomplete() {
    if (els.autocompleteList) {
      els.autocompleteList.hidden = true;
    }
  }

  // ==========================================================================
  // Zoek- & Filterfuncties
  // ==========================================================================

  function matchesGame(game, query, ignoreCategoryAndKd) {
    if (!ignoreCategoryAndKd) {
      if (state.activeCategory !== "all" && game.category !== state.activeCategory) {
        return false;
      }
      if (state.activeKd !== "all" && game.kdCode !== state.activeKd) {
        return false;
      }
    }
    if (!query) return true;

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const kdTerms = (game.kdKerntaken || []).flatMap((kt) => [
      kt.code,
      kt.title,
      ...(kt.werkprocessen || []).map((wp) => `${wp.code} ${wp.title} ${wp.levels || ""}`)
    ]);
    const haystack = [
      game.title,
      game.categoryLabel,
      game.college,
      game.level,
      game.kdCode || "",
      game.kdLabel || "",
      game.kdMeta || "",
      game.description,
      game.keywords || "",
      ...(game.features || []),
      ...kdTerms,
      ...(game.modules || []).map((m) => `${m.label} ${m.badge || ""} ${m.wp || ""}`)
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((t) => haystack.includes(t));
  }

  function matchesKdItem(kd, query) {
    if (!query) return true;
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const colNames = (kd.colleges || []).map((c) => `${c.name} ${c.shortName}`).join(" ");
    const haystack = `${kd.code} kd ${kd.code} ${kd.title} ${kd.label} ${colNames}`.toLowerCase();
    return terms.every((t) => haystack.includes(t));
  }

  function moduleMatchesQuery(mod, query) {
    if (!query || query.length < 2) return false;
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const text = `${mod.label} ${mod.badge || ""} ${mod.wp || ""}`.toLowerCase();
    return terms.every((t) => text.includes(t));
  }

  // ==========================================================================
  // Navigatie-acties (College kiezen, KD kiezen, Terug naar Home)
  // ==========================================================================

  function goToCollegesHome(pushHistory) {
    state.viewMode = "colleges";
    state.activeCollege = null;
    state.activeKd = "all";
    state.activeCategory = "all";
    state.searchQuery = "";
    state.collegeKdStatus = "all";
    state.collegeLocalQuery = "";
    state.collegeExpandGames = false;

    if (els.searchInput) els.searchInput.value = "";
    if (els.searchClear) els.searchClear.classList.remove("visible");
    if (els.kdFilterSelect) {
      els.kdFilterSelect.value = "all";
      els.kdFilterSelect.classList.remove("is-filtered");
    }
    closeAutocomplete();
    syncUrlParams(pushHistory !== false);
    renderDashboard();
  }

  function openCollegeView(collegeId, pushHistory) {
    if (!collegeById.has(collegeId)) return;
    state.viewMode = "colleges";
    state.activeCollege = collegeId;
    state.activeKd = "all";
    state.searchQuery = "";
    state.collegeKdStatus = "all";
    state.collegeLocalQuery = "";
    state.collegeExpandGames = false;

    if (els.searchInput) els.searchInput.value = "";
    if (els.searchClear) els.searchClear.classList.remove("visible");
    if (els.kdFilterSelect) {
      els.kdFilterSelect.value = "all";
      els.kdFilterSelect.classList.remove("is-filtered");
    }
    closeAutocomplete();
    syncUrlParams(pushHistory !== false);
    renderDashboard();
    window.scrollTo(0, 0);
  }

  function openKdView(kdCode, keepCollegeContext, pushHistory) {
    if (!kdCode || kdCode === "all") {
      if (state.activeCollege) {
        state.activeKd = "all";
        syncUrlParams(pushHistory !== false);
        renderDashboard();
      } else {
        goToCollegesHome(pushHistory);
      }
      return;
    }

    if (!keepCollegeContext) {
      state.activeCollege = null;
    }
    state.activeKd = kdCode;
    state.searchQuery = "";
    if (els.searchInput) els.searchInput.value = "";
    if (els.searchClear) els.searchClear.classList.remove("visible");
    if (els.kdFilterSelect) {
      els.kdFilterSelect.value = kdByCode.has(kdCode) ? kdCode : "all";
      els.kdFilterSelect.classList.toggle("is-filtered", true);
    }
    closeAutocomplete();
    syncUrlParams(pushHistory !== false);
    renderDashboard();
    window.scrollTo(0, 0);
  }

  function switchToAllGamesView(pushHistory) {
    state.viewMode = "all-games";
    state.activeCollege = null;
    state.activeKd = "all";
    if (els.kdFilterSelect) {
      els.kdFilterSelect.value = "all";
      els.kdFilterSelect.classList.remove("is-filtered");
    }
    closeAutocomplete();
    syncUrlParams(pushHistory !== false);
    renderDashboard();
  }

  // ==========================================================================
  // HTML Builders voor Game-tegels, College-tegels & Opleiding/KD-tegels
  // ==========================================================================

  function renderKdDetailsBox(game) {
    if (!game.kdKerntaken || game.kdKerntaken.length === 0) return "";
    const totalWp = game.kdKerntaken.reduce(
      (sum, kt) => sum + ((kt.werkprocessen && kt.werkprocessen.length) || 0),
      0
    );
    const kerntakenHtml = game.kdKerntaken
      .map((kt) => {
        const wpsHtml = (kt.werkprocessen || [])
          .map(
            (wp) => `
              <li class="kd-wp-item">
                <span class="kd-wp-code">${escapeHtml(wp.code)}</span>
                <span class="kd-wp-text">
                  ${escapeHtml(wp.title)}${
              wp.levels
                ? ` <span class="kd-wp-levels">— ${escapeHtml(wp.levels)}</span>`
                : ""
            }
                </span>
              </li>`
          )
          .join("");
        return `
          <div class="kd-kt-group">
            <div class="kd-kt-heading">
              <span class="kd-kt-code">${escapeHtml(kt.code)}</span>
              <span class="kd-kt-title">${escapeHtml(kt.title)}</span>
            </div>
            <ul class="kd-wp-list">${wpsHtml}</ul>
          </div>`;
      })
      .join("");

    return `
      <details class="tile-kd-box"${game.kdOpen ? " open" : ""}>
        <summary class="tile-kd-summary">
          <span class="tile-kd-summary-title">
            Kwalificatiedossier, kerntaken &amp; werkprocessen
          </span>
          <span class="tile-kd-summary-count">${game.kdKerntaken.length} kerntaken · ${totalWp} werkprocessen</span>
        </summary>
        <div class="tile-kd-body">
          <div class="tile-kd-dossier-header">
            <strong>${escapeHtml(game.kdLabel || "")}</strong>
            ${game.kdMeta ? `<span class="tile-kd-meta">${escapeHtml(game.kdMeta)}</span>` : ""}
          </div>
          ${kerntakenHtml}
        </div>
      </details>
    `;
  }

  function buildGameTilesHtml(gameList, highlightQuery) {
    const nonWideCount = gameList.filter((g) => !g.wideTile).length;
    const canUseWideTile = gameList.length === 1 || nonWideCount % 2 === 0;

    return gameList
      .map((game, idx) => {
        const featuresHtml = (game.features || [])
          .map((f) => `<span class="feature-tag">${escapeHtml(f)}</span>`)
          .join("");

        const kdPillHtml = game.kdCode
          ? `<button type="button" class="tile-kd-pill" data-action="filter-kd" data-kd-code="${escapeHtml(
              game.kdCode
            )}" title="Bekijk dossier ${escapeHtml(game.kdLabel || game.kdCode)}">${escapeHtml(
              game.kdLabel || `KD ${game.kdCode}`
            )}</button>`
          : "";

        const kdDetailsHtml = renderKdDetailsBox(game);
        const defaultMod = game.modules[0];
        const isWide = gameList.length === 1 || Boolean(game.wideTile && canUseWideTile);
        const spanHubFull = isWide && game.modules.length % 2 === 1;
        const fetchPriorityAttr = idx < 2 ? ' fetchpriority="high"' : ' loading="lazy"';

        const collegeLogoHtml = game.collegeLogo
          ? `<img src="${escapeHtml(game.collegeLogo)}" alt="" class="college-mini-logo" width="18" height="18" aria-hidden="true">`
          : "";

        const gameRowsHtml = (game.modules || [])
          .map((mod, mIdx) => {
            const isMatch = moduleMatchesQuery(mod, highlightQuery);
            const hubClass = mod.isHub ? "is-hub" : "";
            const hubWideClass = spanHubFull && mIdx === 0 ? "is-hub-wide" : "";
            const matchClass = isMatch ? "is-match" : "";
            const badgeClass = mod.isNew
              ? "new-badge"
              : mod.isHub
              ? "hub-badge"
              : "";
            const badgeHtml = mod.badge
              ? `<span class="game-row-badge ${badgeClass}">${escapeHtml(mod.badge)}</span>`
              : "";
            const wpHtml = mod.wp
              ? `<span class="game-row-wp">${escapeHtml(mod.wp)}</span>`
              : "";

            return `
              <li class="tile-game-row ${hubClass} ${hubWideClass} ${matchClass}">
                <button
                  type="button"
                  class="tile-game-play"
                  id="play-${escapeHtml(game.id)}-${escapeHtml(mod.id)}"
                  data-action="play"
                  data-game-id="${escapeHtml(game.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                  title="Klik om '${escapeHtml(mod.label)}' direct te spelen">
                  <span class="row-play-icon" aria-hidden="true">${ICONS.play}</span>
                  <span class="row-game-info">
                    <span class="row-game-title">${escapeHtml(mod.label)}</span>
                    ${badgeHtml}
                    ${wpHtml}
                  </span>
                </button>

                <div class="tile-game-tools">
                  <button
                    type="button"
                    class="btn-row-action"
                    id="link-${escapeHtml(game.id)}-${escapeHtml(mod.id)}"
                    data-action="copy-link"
                    data-game-id="${escapeHtml(game.id)}"
                    data-module-id="${escapeHtml(mod.id)}"
                    title="Kopieer speellink van '${escapeHtml(mod.label)}'">
                    ${ICONS.link}
                    <span>Link</span>
                  </button>

                  <button
                    type="button"
                    class="btn-row-action btn-row-canvas"
                    id="embed-${escapeHtml(game.id)}-${escapeHtml(mod.id)}"
                    data-action="copy-embed"
                    data-game-id="${escapeHtml(game.id)}"
                    data-module-id="${escapeHtml(mod.id)}"
                    title="Kopieer Canvas embed-code van '${escapeHtml(mod.label)}'">
                    ${ICONS.code}
                    <span>Canvas</span>
                  </button>
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <article class="game-tile ${isWide ? "game-tile-wide" : ""}" id="tile-${escapeHtml(game.id)}" data-game-id="${escapeHtml(game.id)}">
            <div class="tile-top-split">
              <div
                class="tile-media"
                role="button"
                tabindex="0"
                aria-label="Open en speel ${escapeHtml(game.title)}"
                data-action="play"
                data-game-id="${escapeHtml(game.id)}"
                data-module-id="${escapeHtml(defaultMod.id)}">
                <img
                  src="${escapeHtml(game.image)}"
                  alt="${escapeHtml(game.imageAlt || game.title)}"${fetchPriorityAttr}
                  width="960"
                  height="540">
                <div class="tile-badges-top">
                  <span class="tile-domain-badge">${escapeHtml(game.categoryLabel)}</span>
                  <span class="tile-level-badge">${escapeHtml(game.level)}</span>
                </div>
                <span class="tile-play-pill">
                  <span class="play-dot">${ICONS.play}</span>
                  <span>Open speler (${game.modules.length})</span>
                </span>
              </div>

              <div class="tile-intro">
                <div class="tile-header">
                  <span class="tile-college">${collegeLogoHtml}<span>${escapeHtml(game.college)}</span></span>
                  <h2 class="tile-title">${escapeHtml(game.title)}</h2>
                  ${kdPillHtml}
                </div>

                <p class="tile-desc">${escapeHtml(game.description)}</p>

                <div class="tile-features" aria-label="Kenmerken">
                  ${featuresHtml}
                  ${game.teacherUrl ? '<a class="tile-help-link" target="_blank" rel="noopener noreferrer" href="' + escapeHtml(game.teacherUrl) + '">Alle links en embedcodes ↗</a>' : ""}
                </div>
              </div>
            </div>

            ${kdDetailsHtml}

            <div class="tile-games-panel">
              <div class="tile-games-header">
                <span class="tile-games-heading">
                  Klik een onderwijsgame aan om te spelen:
                </span>
                <button
                  type="button"
                  class="tile-help-link tile-canvas-help-btn"
                  id="embed-help-btn-${escapeHtml(game.id)}"
                  data-action="open-guide"
                  data-game-id="${escapeHtml(game.id)}"
                  aria-haspopup="dialog"
                  aria-controls="guide-modal-backdrop"
                  title="Handleiding en kopieerknoppen om deze game in Canvas te plaatsen">
                  ${ICONS.help}
                  <span>Game in Canvas plaatsen</span>
                </button>
              </div>

              <ul class="tile-games-list ${isWide ? "tile-games-list-2col" : ""}" aria-label="Onderwijsgames binnen ${escapeHtml(game.title)}">
                ${gameRowsHtml}
              </ul>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function buildKdPhotoCardHtml(kd, collegeObj, showCollegeChips) {
    const kdGames = getGamesForKd(kd.code, collegeObj);
    const isPlayable = kdGames.length > 0;
    const totalModules = kdGames.reduce(
      (sum, g) => sum + ((g.modules && g.modules.length) || 0),
      0
    );

    const codeBadgeText = /^\d+$/.test(kd.code)
      ? `KD ${kd.code}`
      : kd.isKeuzedeel
      ? "Keuzedeel"
      : "Opleiding";

    const statusBadgeHtml = isPlayable
      ? `<span class="kd-status-badge is-playable">● Direct speelbaar</span>`
      : `<span class="kd-status-badge is-upcoming">Binnenkort beschikbaar</span>`;

    const metaLabel = collegeObj
      ? `${codeBadgeText} · ${collegeObj.name}`
      : `${codeBadgeText}`;

    const descText = isPlayable
      ? kdGames.length === 1
        ? `${kdGames[0].description}`
        : `${kdGames.length} game-collecties beschikbaar (${kdGames.map((g) => g.title).join(", ")}).`
      : "Onderwijsgames voor dit kwalificatiedossier zijn momenteel in voorbereiding.";

    let collegeChipsHtml = "";
    if (showCollegeChips && kd.colleges && kd.colleges.length > 0) {
      const chips = kd.isCollegeWide
        ? `<span class="kd-upcoming-note">Inzetbaar op alle 12 MBO Colleges</span>`
        : kd.colleges
            .map(
              (c) =>
                `<button type="button" class="kd-college-chip" data-action="open-college" data-college-id="${escapeHtml(
                  c.id
                )}">${escapeHtml(c.name)}</button>`
            )
            .join("");
      collegeChipsHtml = `<div class="kd-college-chips">${chips}</div>`;
    }

    let footerInnerHtml = "";
    if (isPlayable) {
      footerInnerHtml = `
        <button
          type="button"
          class="btn-kd-open"
          data-action="open-kd"
          data-kd-code="${escapeHtml(kd.code)}"
          data-keep-college="${collegeObj ? "true" : "false"}">
          <span>Bekijk &amp; speel (${totalModules} ${totalModules === 1 ? "game" : "games"})</span>
          <span aria-hidden="true">→</span>
        </button>
      `;
    } else if (kd.relatedKdCode && gamesByKd.has(kd.relatedKdCode)) {
      const relKd = kdByCode.get(kd.relatedKdCode);
      footerInnerHtml = `
        <button
          type="button"
          class="btn-kd-related-hint"
          data-action="open-kd"
          data-kd-code="${escapeHtml(kd.relatedKdCode)}"
          data-keep-college="${collegeObj ? "true" : "false"}">
          Tip: bekijk alvast ${escapeHtml(relKd ? relKd.label : `KD ${kd.relatedKdCode}`)} →
        </button>
      `;
    } else {
      footerInnerHtml = `<span class="kd-upcoming-note">Binnenkort beschikbaar op dit dashboard</span>`;
    }

    const cardIdSuffix = collegeObj ? `${collegeObj.id}-${kd.code}` : kd.code;
    const playableAttrs = isPlayable
      ? `data-action="open-kd" data-kd-code="${escapeHtml(kd.code)}" data-keep-college="${
          collegeObj ? "true" : "false"
        }" tabindex="0" role="button" aria-label="Open onderwijsgames van ${escapeHtml(kd.label)}"`
      : "";

    return `
      <article
        class="kd-card ${isPlayable ? "is-playable" : "is-upcoming"}"
        id="kd-card-${escapeHtml(cardIdSuffix)}"
        ${playableAttrs}>
        <div class="kd-card-media">
          <img
            src="${escapeHtml(kd.image)}"
            alt="${escapeHtml(kd.imageAlt || kd.label)}"
            width="720"
            height="405"
            loading="lazy">
          <div class="kd-card-badges">
            <span class="kd-code-badge">${escapeHtml(codeBadgeText)}</span>
            ${statusBadgeHtml}
          </div>
        </div>

        <div class="kd-card-body">
          <span class="kd-card-meta">${escapeHtml(metaLabel)}</span>
          <h3 class="kd-card-title">${escapeHtml(kd.title)}</h3>
          <p class="kd-card-desc">${escapeHtml(descText)}</p>
          ${collegeChipsHtml}
        </div>

        <div class="kd-card-footer">
          ${footerInnerHtml}
        </div>
      </article>
    `;
  }

  // ==========================================================================
  // Hoofd-Weergave Router (renderDashboard)
  // ==========================================================================

  function updateTopModeControls(effectiveView) {
    const isCollegesFlow =
      effectiveView === "colleges-home" || effectiveView === "college-detail";
    const isAllGamesFlow = effectiveView === "all-games";

    if (els.modeBtnColleges) {
      els.modeBtnColleges.classList.toggle("active", isCollegesFlow);
      els.modeBtnColleges.setAttribute("aria-pressed", isCollegesFlow ? "true" : "false");
    }
    if (els.modeBtnAllGames) {
      els.modeBtnAllGames.classList.toggle("active", isAllGamesFlow);
      els.modeBtnAllGames.setAttribute("aria-pressed", isAllGamesFlow ? "true" : "false");
    }
    if (els.categoryTabsWrap) {
      els.categoryTabsWrap.hidden = !isAllGamesFlow;
    }
    if (els.headerCollegesBtn) {
      els.headerCollegesBtn.hidden = effectiveView === "colleges-home";
    }
    if (els.heroSection) {
      els.heroSection.hidden = effectiveView !== "colleges-home";
    }
  }

  function getEffectiveView() {
    if (state.activeKd && state.activeKd !== "all") {
      return "kd-detail";
    }
    if (state.searchQuery.trim().length > 0 && state.viewMode !== "all-games") {
      return "global-search";
    }
    if (state.activeCollege && collegeById.has(state.activeCollege)) {
      return "college-detail";
    }
    if (state.viewMode === "all-games") {
      return "all-games";
    }
    return "colleges-home";
  }

  function renderCollegesHomeView() {
    if (els.filterStatus) els.filterStatus.hidden = true;

    const rocvaCount = colleges.filter((c) => c.rocId === "rocva").length;
    const rocvfCount = colleges.filter((c) => c.rocId === "rocvf").length;

    const visibleColleges =
      state.rocFilter === "all"
        ? colleges
        : colleges.filter((c) => c.rocId === state.rocFilter);

    els.viewContextHeader.innerHTML = `
      <div class="section-heading-bar">
        <div class="section-heading-copy">
          <h2>Kies een MBO College</h2>
          <p>Klik op een college om direct alle opleidingen en kwalificatiedossiers met foto te bekijken.</p>
        </div>

        <div class="roc-filter-pills" role="toolbar" aria-label="Filter op ROC">
          <button
            type="button"
            class="cat-tab ${state.rocFilter === "all" ? "active" : ""}"
            id="roc-filter-all"
            data-action="filter-roc"
            data-roc="all">
            <span>Alle colleges</span>
            <span class="cat-count">${colleges.length}</span>
          </button>
          <button
            type="button"
            class="cat-tab ${state.rocFilter === "rocva" ? "active" : ""}"
            id="roc-filter-rocva"
            data-action="filter-roc"
            data-roc="rocva">
            <span>ROC van Amsterdam</span>
            <span class="cat-count">${rocvaCount}</span>
          </button>
          <button
            type="button"
            class="cat-tab ${state.rocFilter === "rocvf" ? "active" : ""}"
            id="roc-filter-rocvf"
            data-action="filter-roc"
            data-roc="rocvf">
            <span>ROC van Flevoland</span>
            <span class="cat-count">${rocvfCount}</span>
          </button>
        </div>
      </div>
    `;

    els.gamesGrid.className = "colleges-grid";
    els.gamesGrid.innerHTML = visibleColleges
      .map((college, idx) => {
        const stats = getCollegeStats(college);
        const fetchPriorityAttr = idx < 3 ? ' fetchpriority="high"' : ' loading="lazy"';
        const rocBadgeClass = college.rocId === "rocvf" ? "is-rocvf" : "is-rocva";

        return `
          <button
            type="button"
            class="college-card"
            id="college-card-${escapeHtml(college.id)}"
            data-action="open-college"
            data-college-id="${escapeHtml(college.id)}"
            aria-label="Open ${escapeHtml(college.name)} (${stats.totalKds} opleidingen)">
            <div class="college-card-media">
              <img
                src="${escapeHtml(college.image)}"
                alt="${escapeHtml(college.imageAlt)}"${fetchPriorityAttr}
                width="880"
                height="495">
              <div class="college-card-badges">
                <span class="roc-org-badge ${rocBadgeClass}">${escapeHtml(college.roc)}</span>
                <span class="college-city-badge">${escapeHtml(college.city)}</span>
              </div>
            </div>

            <div class="college-card-body">
              <h3 class="college-card-title">${escapeHtml(college.name)}</h3>
              <p class="college-card-tagline">${escapeHtml(college.tagline)}</p>
            </div>

            <div class="college-card-footer">
              <div class="college-card-stats">
                <span class="college-pill-playable">✓ ${stats.playableKdCount} ${
          stats.playableKdCount === 1 ? "KD speelbaar" : "KD's speelbaar"
        }</span>
                <span class="college-pill-total">${stats.totalKds} opleidingen</span>
              </div>
              <span class="college-card-cta">Opleidingen →</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderCollegeDetailView() {
    if (els.filterStatus) els.filterStatus.hidden = true;
    const college = collegeById.get(state.activeCollege);
    if (!college) {
      goToCollegesHome(false);
      return;
    }

    const stats = getCollegeStats(college);
    const rocBadgeClass = college.rocId === "rocvf" ? "is-rocvf" : "is-rocva";

    // Sorteer opleidingen: direct speelbaar eerst (eigen college voorop, college-breed achteraan speelbaar), daarna binnenkort op KD-nummer
    const sortedKds = (college.kds || []).slice().sort((a, b) => {
      const aPlay = gamesByKd.has(a.code);
      const bPlay = gamesByKd.has(b.code);
      if (aPlay !== bPlay) return aPlay ? -1 : 1;
      if (aPlay && bPlay) {
        const aWide = a.isCollegeWide ? 1 : 0;
        const bWide = b.isCollegeWide ? 1 : 0;
        if (aWide !== bWide) return aWide - bWide;
      }
      return a.code.localeCompare(b.code, "nl");
    });

    const localQ = state.collegeLocalQuery.trim().toLowerCase();
    const filteredKds = sortedKds.filter((kd) => {
      const isPlay = gamesByKd.has(kd.code);
      if (state.collegeKdStatus === "playable" && !isPlay) return false;
      if (state.collegeKdStatus === "upcoming" && isPlay) return false;
      if (!localQ) return true;
      const kdGames = gamesByKd.get(kd.code) || [];
      const extraText = kdGames.map((g) => `${g.title} ${g.description} ${g.keywords || ""}`).join(" ");
      return `${kd.code} ${kd.title} ${kd.label} ${extraText}`.toLowerCase().includes(localQ);
    });

    els.viewContextHeader.innerHTML = `
      <div class="breadcrumb-bar">
        <button type="button" class="btn-back-nav" id="back-to-colleges-btn" data-action="go-home">
          ← Alle 12 MBO Colleges
        </button>
        <div class="breadcrumb-trail">
          <span>${escapeHtml(college.roc)}</span>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${escapeHtml(college.name)}</span>
        </div>
      </div>

      <div class="college-banner">
        <div class="college-banner-top">
          <img
            src="${escapeHtml(college.image)}"
            alt="${escapeHtml(college.imageAlt)}"
            class="college-banner-photo"
            width="440"
            height="248">
          <div class="college-banner-info">
            <div class="college-banner-eyebrow">
              <span class="roc-org-badge ${rocBadgeClass}">${escapeHtml(college.roc)}</span>
              <span>${escapeHtml(college.address)}</span>
            </div>
            <h2>${escapeHtml(college.name)}</h2>
            <p>${escapeHtml(college.tagline)}</p>
          </div>
        </div>

        <div class="college-banner-toolbar">
          <div class="college-subfilters" role="toolbar" aria-label="Filter opleidingen binnen ${escapeHtml(college.name)}">
            <button
              type="button"
              class="cat-tab ${state.collegeKdStatus === "all" ? "active" : ""}"
              id="college-filter-all"
              data-action="college-kd-status"
              data-status="all">
              <span>Alle opleidingen / KD's</span>
              <span class="cat-count">${stats.totalKds}</span>
            </button>
            <button
              type="button"
              class="cat-tab ${state.collegeKdStatus === "playable" ? "active" : ""}"
              id="college-filter-playable"
              data-action="college-kd-status"
              data-status="playable">
              <span>Direct speelbaar</span>
              <span class="cat-count">${stats.playableKdCount}</span>
            </button>
            <button
              type="button"
              class="cat-tab ${state.collegeKdStatus === "upcoming" ? "active" : ""}"
              id="college-filter-upcoming"
              data-action="college-kd-status"
              data-status="upcoming">
              <span>Binnenkort beschikbaar</span>
              <span class="cat-count">${stats.upcomingKdCount}</span>
            </button>
          </div>

          <div class="college-toolbar-right">
            <input
              type="search"
              id="college-local-filter"
              class="college-local-filter"
              value="${escapeHtml(state.collegeLocalQuery)}"
              placeholder="Filter binnen ${escapeHtml(college.shortName)}...">
            <button
              type="button"
              class="btn-expand-games ${state.collegeExpandGames ? "active" : ""}"
              id="college-expand-games-btn"
              data-action="toggle-college-expand">
              ${state.collegeExpandGames ? "Toon als opleiding-tegels" : `Toon alle speelbare games uitgeklapt (${stats.totalModulesCount})`}
            </button>
          </div>
        </div>
      </div>
    `;

    renderCollegeGridItems(college, filteredKds);

    const localInput = document.getElementById("college-local-filter");
    if (localInput) {
      localInput.addEventListener("input", () => {
        state.collegeLocalQuery = localInput.value;
        const qNow = state.collegeLocalQuery.trim().toLowerCase();
        const nextFiltered = sortedKds.filter((kd) => {
          const isPlay = gamesByKd.has(kd.code);
          if (state.collegeKdStatus === "playable" && !isPlay) return false;
          if (state.collegeKdStatus === "upcoming" && isPlay) return false;
          if (!qNow) return true;
          const kdGames = gamesByKd.get(kd.code) || [];
          const extraText = kdGames.map((g) => `${g.title} ${g.description} ${g.keywords || ""}`).join(" ");
          return `${kd.code} ${kd.title} ${kd.label} ${extraText}`.toLowerCase().includes(qNow);
        });
        renderCollegeGridItems(college, nextFiltered);
      });
    }
  }

  function renderCollegeGridItems(college, filteredKds) {
    if (state.collegeExpandGames) {
      const seenIds = new Set();
      const collegeGames = [];
      filteredKds.forEach((kd) => {
        getGamesForKd(kd.code, college).forEach((g) => {
          if (!seenIds.has(g.id)) {
            seenIds.add(g.id);
            collegeGames.push(g);
          }
        });
      });

      els.gamesGrid.className = "games-grid";
      if (collegeGames.length === 0) {
        els.gamesGrid.innerHTML = `
          <div class="empty-state">
            <h3>Geen speelbare games voor deze filterkeuze binnen ${escapeHtml(college.name)}</h3>
            <p>Wis het filter of schakel terug naar de opleiding-tegels.</p>
          </div>
        `;
      } else {
        els.gamesGrid.innerHTML = buildGameTilesHtml(collegeGames, state.collegeLocalQuery.trim());
      }
      return;
    }

    els.gamesGrid.className = "kd-cards-grid";
    if (filteredKds.length === 0) {
      els.gamesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Geen opleidingen gevonden binnen ${escapeHtml(college.name)}</h3>
          <p>Pas de zoekterm of het filter hierboven aan om alle ${college.kds.length} opleidingen van dit college te zien.</p>
        </div>
      `;
      return;
    }

    els.gamesGrid.innerHTML = filteredKds
      .map((kd) => buildKdPhotoCardHtml(kd, college, false))
      .join("");
  }

  function renderKdDetailView() {
    if (els.filterStatus) els.filterStatus.hidden = true;
    const kdCode = state.activeKd;
    const kdObj = kdByCode.get(kdCode);
    const activeCollegeObj = state.activeCollege ? collegeById.get(state.activeCollege) : null;
    const kdGames = getGamesForKd(kdCode, activeCollegeObj);

    const kdTitleText = kdObj
      ? kdObj.label
      : kdGames[0]
      ? kdGames[0].kdLabel || `KD ${kdCode}`
      : `KD ${kdCode}`;

    const backBtnHtml = activeCollegeObj
      ? `<button type="button" class="btn-back-nav" id="back-to-college-btn" data-action="back-to-college" data-college-id="${escapeHtml(
          activeCollegeObj.id
        )}">← Terug naar ${escapeHtml(activeCollegeObj.name)}</button>`
      : `<button type="button" class="btn-back-nav" id="back-to-colleges-btn" data-action="go-home">← Alle 12 MBO Colleges</button>`;

    const collegesChipsHtml =
      kdObj && !kdObj.isCollegeWide && kdObj.colleges && kdObj.colleges.length > 0
        ? `<div class="kd-college-chips">
            ${kdObj.colleges
              .map(
                (c) =>
                  `<button type="button" class="kd-college-chip" data-action="open-college" data-college-id="${escapeHtml(
                    c.id
                  )}">${escapeHtml(c.name)}</button>`
              )
              .join("")}
          </div>`
        : "";

    els.viewContextHeader.innerHTML = `
      <div class="breadcrumb-bar">
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          ${backBtnHtml}
          ${
            activeCollegeObj
              ? `<button type="button" class="btn-back-nav" id="breadcrumb-all-colleges-btn" data-action="go-home">Alle colleges</button>`
              : ""
          }
        </div>
        <div class="breadcrumb-trail">
          ${
            activeCollegeObj
              ? `<span>${escapeHtml(activeCollegeObj.name)}</span><span class="breadcrumb-sep">/</span>`
              : ""
          }
          <span class="breadcrumb-current">${escapeHtml(kdTitleText)}</span>
        </div>
      </div>

      <div class="section-heading-bar">
        <div class="section-heading-copy">
          <h2>${escapeHtml(kdTitleText)}</h2>
          <p>${
            kdGames.length > 0
              ? "Klik een oefening of het spelmenu aan om direct te spelen, of kopieer de speellink / Canvas-code."
              : "Overzicht van dit kwalificatiedossier en de MBO Colleges waar deze opleiding wordt aangeboden."
          }</p>
        </div>
        ${collegesChipsHtml}
      </div>
    `;

    els.gamesGrid.className = "games-grid";

    if (kdGames.length > 0) {
      els.gamesGrid.innerHTML = buildGameTilesHtml(kdGames, "");
      return;
    }

    // Geen speelbare game nog voor dit KD -> toon fraaie ROC KD-detailkaart met echte foto
    const imgSrc = kdObj ? kdObj.image : "assets/images/colleges/college-westpoort.webp";
    const relHintHtml =
      kdObj && kdObj.relatedKdCode && gamesByKd.has(kdObj.relatedKdCode)
        ? `<button type="button" class="btn-kd-search" data-action="open-kd" data-kd-code="${escapeHtml(
            kdObj.relatedKdCode
          )}">Bekijk speelbare games voor ${escapeHtml(
            (kdByCode.get(kdObj.relatedKdCode) || {}).label || `KD ${kdObj.relatedKdCode}`
          )} →</button>`
        : "";

    els.gamesGrid.innerHTML = `
      <article class="kd-upcoming-detail" id="kd-upcoming-detail-${escapeHtml(kdCode)}">
        <div class="kd-upcoming-detail-media">
          <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(kdTitleText)}" width="720" height="405">
        </div>
        <div class="kd-upcoming-detail-body">
          <div>
            <span class="kd-status-badge is-upcoming">Binnenkort beschikbaar</span>
          </div>
          <h2>${escapeHtml(kdTitleText)}</h2>
          <p>
            Voor dit kwalificatiedossier zijn de interactieve onderwijsgames momenteel in ontwikkeling. Zodra de oefeningen gereed zijn, verschijnen hier direct de speellinks en Canvas embed-codes.
          </p>
          ${collegesChipsHtml}
          <div class="kd-upcoming-actions">
            ${relHintHtml}
            ${
              activeCollegeObj
                ? `<button type="button" class="btn-back-nav" data-action="back-to-college" data-college-id="${escapeHtml(
                    activeCollegeObj.id
                  )}">← Terug naar ${escapeHtml(activeCollegeObj.name)}</button>`
                : `<button type="button" class="btn-back-nav" data-action="go-home">← Terug naar alle 12 colleges</button>`
            }
          </div>
        </div>
      </article>
    `;
  }

  function renderGlobalSearchView() {
    const query = state.searchQuery.trim();
    const matchedGames = games.filter((g) => matchesGame(g, query, true));
    const matchedUpcomingKds = allKds.filter(
      (kd) => !gamesByKd.has(kd.code) && matchesKdItem(kd, query)
    );
    const matchedColleges = colleges.filter((c) => {
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      const hay = `${c.name} ${c.shortName} ${c.city} ${c.roc} ${c.tagline}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    const totalModules = matchedGames.reduce(
      (s, g) => s + ((g.modules && g.modules.length) || 0),
      0
    );

    if (els.filterStatus && els.filterStatusText) {
      els.filterStatusText.textContent = `Zoekresultaten voor "${query}": ${matchedGames.length} speelbare ${
        matchedGames.length === 1 ? "collectie" : "collecties"
      } (${totalModules} games) en ${matchedUpcomingKds.length} overige KD's`;
      els.filterStatus.hidden = false;
    }

    const collegeMatchesHtml =
      matchedColleges.length > 0
        ? `<div class="kd-college-chips" style="margin-bottom: 14px;">
            ${matchedColleges
              .map(
                (c) =>
                  `<button type="button" class="btn-back-nav" data-action="open-college" data-college-id="${escapeHtml(
                    c.id
                  )}">Open ${escapeHtml(c.name)} (${c.kds.length} opleidingen) →</button>`
              )
              .join("")}
          </div>`
        : "";

    els.viewContextHeader.innerHTML = `
      <div class="breadcrumb-bar">
        <button type="button" class="btn-back-nav" data-action="go-home">
          ← Terug naar alle 12 MBO Colleges
        </button>
      </div>
      ${collegeMatchesHtml}
    `;

    if (matchedGames.length === 0 && matchedUpcomingKds.length === 0) {
      els.gamesGrid.className = "games-grid";
      els.gamesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Geen kwalificatiedossiers of onderwijsgames gevonden voor "${escapeHtml(query)}"</h3>
          <p>Controleer het 5-cijferige KD-nummer of probeer een korter trefwoord (bijv. 23458, Patisserie, Luchtvracht, Zorg of Bouw).</p>
          <button type="button" class="btn-reset-filter" data-action="go-home">
            Terug naar alle 12 MBO Colleges
          </button>
        </div>
      `;
      return;
    }

    els.gamesGrid.className = "search-results-stack";
    const sections = [];

    if (matchedGames.length > 0) {
      sections.push(`
        <div class="search-results-group">
          <h2 class="search-group-title">
            <span>Direct speelbare onderwijsgames</span>
            <span class="search-group-count">${matchedGames.length}</span>
          </h2>
          <div class="games-grid">
            ${buildGameTilesHtml(matchedGames, query)}
          </div>
        </div>
      `);
    }

    if (matchedUpcomingKds.length > 0) {
      sections.push(`
        <div class="search-results-group">
          <h2 class="search-group-title">
            <span>Overige passende kwalificatiedossiers (binnenkort beschikbaar)</span>
            <span class="search-group-count">${matchedUpcomingKds.length}</span>
          </h2>
          <div class="kd-cards-grid">
            ${matchedUpcomingKds.map((kd) => buildKdPhotoCardHtml(kd, null, true)).join("")}
          </div>
        </div>
      `);
    }

    els.gamesGrid.innerHTML = sections.join("");
  }

  function renderAllGamesView() {
    renderCategoryTabs();
    const query = state.searchQuery.trim();
    const filtered = games.filter((g) => matchesGame(g, query, false));

    const isFiltered = state.activeCategory !== "all" || query.length > 0;
    if (els.filterStatus && els.filterStatusText) {
      if (isFiltered) {
        const totalMods = filtered.reduce(
          (sum, g) => sum + ((g.modules && g.modules.length) || 0),
          0
        );
        els.filterStatusText.textContent = `${filtered.length} speelbare ${
          filtered.length === 1 ? "tegel" : "tegels"
        } · ${totalMods} aanklikbare games`;
        els.filterStatus.hidden = false;
      } else {
        els.filterStatus.hidden = true;
      }
    }

    els.viewContextHeader.innerHTML = `
      <div class="section-heading-bar">
        <div class="section-heading-copy">
          <h2>Alle direct speelbare onderwijsgames (${filtered.length})</h2>
          <p>Filter hierboven op vakgebied of keer terug naar het overzicht van de 12 MBO Colleges.</p>
        </div>
        <button type="button" class="btn-back-nav" data-action="go-home">
          ← Bekijk per MBO College (12)
        </button>
      </div>
    `;

    els.gamesGrid.className = "games-grid";
    if (filtered.length === 0) {
      els.gamesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Geen games gevonden voor deze filtercombinatie</h3>
          <p>Kies een ander vakgebied of bekijk weer alle ${games.length} speelbare collecties.</p>
          <button type="button" class="btn-reset-filter" id="reset-all-games-filter-btn">
            Toon alle ${games.length} collecties
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-all-games-filter-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "all";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          if (els.searchClear) els.searchClear.classList.remove("visible");
          syncUrlParams(false);
          renderDashboard();
        });
      }
      return;
    }

    els.gamesGrid.innerHTML = buildGameTilesHtml(filtered, query);
  }

  function renderDashboard() {
    const view = getEffectiveView();
    updateTopModeControls(view);

    if (view === "kd-detail") {
      renderKdDetailView();
    } else if (view === "global-search") {
      renderGlobalSearchView();
    } else if (view === "college-detail") {
      renderCollegeDetailView();
    } else if (view === "all-games") {
      renderAllGamesView();
    } else {
      renderCollegesHomeView();
    }
  }

  // ==========================================================================
  // Live Game Speler Modal
  // ==========================================================================

  function renderPlayerTabs(game, activeMod) {
    if (!els.playerTabsBar) return;
    if (!game.modules || game.modules.length <= 1) {
      els.playerTabsBar.style.display = "none";
      els.playerTabsBar.innerHTML = "";
      return;
    }

    els.playerTabsBar.style.display = "flex";
    els.playerTabsBar.innerHTML = game.modules
      .map((m) => {
        const isActive = m.id === activeMod.id;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive ? "true" : "false"}"
            class="player-tab ${isActive ? "active" : ""}"
            data-module-id="${escapeHtml(m.id)}">
            ${escapeHtml(m.label)}
          </button>
        `;
      })
      .join("");

    window.requestAnimationFrame(() => {
      const activeTabEl = els.playerTabsBar.querySelector(".player-tab.active");
      if (activeTabEl && activeTabEl.scrollIntoView) {
        activeTabEl.scrollIntoView({ block: "nearest", inline: "center" });
      }
    });
  }

  function updatePlayerView() {
    const game = getGameById(state.playerGameId);
    if (!game) return;
    const mod = getModule(game, state.selectedModules[game.id]);
    if (!mod) return;

    els.playerTitle.textContent = `${game.title} · ${mod.label}`;
    els.playerNewTabLink.href = mod.playUrl;

    renderPlayerTabs(game, mod);

    els.playerLoader.classList.remove("hidden");
    els.playerIframe.src = mod.playUrl;
  }

  function restoreFocusSafely(el, fallbackEl) {
    const target =
      el && el.isConnected && typeof el.focus === "function" && el !== document.body
        ? el
        : fallbackEl;
    if (target && target.isConnected && typeof target.focus === "function") {
      target.focus();
    }
  }

  function getFocusableElements(container) {
    if (!container) return [];
    const selector = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "summary",
      "[tabindex]:not([tabindex='-1'])"
    ].join(",");
    return Array.from(container.querySelectorAll(selector)).filter((node) => {
      return node.offsetParent !== null && getComputedStyle(node).visibility !== "hidden";
    });
  }

  function trapFocusInDialog(e, dialogEl) {
    if (e.key !== "Tab" || !dialogEl) return;
    const focusables = getFocusableElements(dialogEl);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !dialogEl.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !dialogEl.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }

  function openPlayerModal(gameId, moduleId, triggerEl) {
    const game = getGameById(gameId);
    if (!game) return;
    state.playerTriggerEl = triggerEl || document.activeElement;
    state.playerGameId = gameId;
    if (moduleId) {
      state.selectedModules[gameId] = moduleId;
    }
    els.playerBackdrop.classList.add("open");
    document.body.classList.add("modal-open");
    updatePlayerView();
    els.playerCloseBtn.focus();
  }

  function closePlayerModal() {
    if (!els.playerBackdrop.classList.contains("open")) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    els.playerBackdrop.classList.remove("open");
    if (!els.guideBackdrop.classList.contains("open")) {
      document.body.classList.remove("modal-open");
    }
    els.playerIframe.src = "about:blank";
    state.playerGameId = null;
    restoreFocusSafely(state.playerTriggerEl, els.guideHeaderOpenBtn);
  }

  // ==========================================================================
  // Handleiding ‘Game in Canvas plaatsen’ & Schermafbeelding Vergroten
  // ==========================================================================

  function getGuideShotButtons() {
    if (!els.guideBackdrop) return [];
    return Array.from(els.guideBackdrop.querySelectorAll(".guide-shot-btn[data-zoom-src]"));
  }

  function renderZoomShot(index) {
    const buttons = getGuideShotButtons();
    if (!buttons.length || !els.zoomImg) return;
    const safeIndex = ((index % buttons.length) + buttons.length) % buttons.length;
    const btn = buttons[safeIndex];
    state.zoomIndex = safeIndex;
    state.zoomTriggerEl = btn;

    els.zoomImg.src = btn.dataset.zoomSrc || "";
    els.zoomImg.alt = btn.dataset.zoomAlt || "";
    if (els.zoomCaption) {
      els.zoomCaption.textContent = btn.dataset.zoomCaption || "Vergrote schermafbeelding";
    }
    if (els.zoomCounter) {
      els.zoomCounter.textContent = `${safeIndex + 1} / ${buttons.length}`;
    }
  }

  function openImageZoom(buttonEl) {
    if (!els.zoomBackdrop || !buttonEl) return;
    const buttons = getGuideShotButtons();
    const idx = buttons.indexOf(buttonEl);
    if (idx < 0) return;

    renderZoomShot(idx);
    els.zoomBackdrop.classList.add("open");
    document.body.classList.add("modal-open");
    if (els.zoomCloseBtn) {
      els.zoomCloseBtn.focus();
    }
  }

  function closeImageZoom(skipFocusReturn) {
    if (!els.zoomBackdrop || !els.zoomBackdrop.classList.contains("open")) return;
    els.zoomBackdrop.classList.remove("open");
    if (els.zoomImg) {
      els.zoomImg.src = "";
      els.zoomImg.alt = "";
    }
    if (
      !els.guideBackdrop.classList.contains("open") &&
      !els.playerBackdrop.classList.contains("open")
    ) {
      document.body.classList.remove("modal-open");
    }
    if (!skipFocusReturn) {
      restoreFocusSafely(state.zoomTriggerEl, els.guideCloseBtn);
    }
  }

  function updateGuideModalGameSection() {
    const game = getGameById(state.guideGameId);
    if (!game) {
      els.guideGameBox.style.display = "none";
      return;
    }

    const mod = getModule(game, state.selectedModules[game.id]);
    els.guideGameBox.style.display = "flex";
    els.guideGameTitle.textContent = game.title;

    if (game.modules.length > 1) {
      if (els.guideModuleSelectWrap) els.guideModuleSelectWrap.style.display = "block";
      els.guideModuleSelect.innerHTML = game.modules
        .map(
          (m) =>
            `<option value="${escapeHtml(m.id)}" ${
              m.id === mod.id ? "selected" : ""
            }>${escapeHtml(m.label)}</option>`
        )
        .join("");
    } else {
      if (els.guideModuleSelectWrap) els.guideModuleSelectWrap.style.display = "none";
      els.guideModuleSelect.innerHTML = "";
    }

    if (game.teacherTip) {
      els.guideTeacherTip.style.display = "block";
      els.guideTeacherTip.innerHTML = `<strong>Docententip:</strong> ${escapeHtml(game.teacherTip)}`;
    } else {
      els.guideTeacherTip.style.display = "none";
    }

    els.guideCodePreview.textContent = mod.embedCode;
  }

  function openGuideModal(gameId, moduleId, triggerEl) {
    const fallbackEl = els.guideHeaderOpenBtn;
    const candidateTrigger =
      triggerEl && triggerEl !== document.body
        ? triggerEl
        : document.activeElement && document.activeElement !== document.body
        ? document.activeElement
        : fallbackEl;
    state.guideTriggerEl = candidateTrigger;
    state.guideGameId = gameId || null;
    if (gameId && moduleId) {
      state.selectedModules[gameId] = moduleId;
    }
    updateGuideModalGameSection();
    els.guideBackdrop.classList.add("open");
    document.body.classList.add("modal-open");
    if (els.guideBody) {
      els.guideBody.scrollTop = 0;
    }
    els.guideCloseBtn.focus();
  }

  function closeGuideModal() {
    if (!els.guideBackdrop.classList.contains("open")) return;
    if (els.zoomBackdrop && els.zoomBackdrop.classList.contains("open")) {
      closeImageZoom(true);
    }
    els.guideBackdrop.classList.remove("open");
    if (!els.playerBackdrop.classList.contains("open")) {
      document.body.classList.remove("modal-open");
    }
    state.guideGameId = null;

    if (window.location.hash === "#canvas-hulp" && window.history && window.history.replaceState) {
      const cleanUrl = window.location.pathname + window.location.search;
      window.history.replaceState(null, "", cleanUrl);
    }

    restoreFocusSafely(state.guideTriggerEl, els.guideHeaderOpenBtn);
  }

  function syncGuideWithHash() {
    if (window.location.hash === "#canvas-hulp") {
      if (!els.guideBackdrop.classList.contains("open")) {
        openGuideModal(null, null, els.guideHeaderOpenBtn);
      }
    } else if (els.guideBackdrop.classList.contains("open") && state.guideGameId === null) {
      closeGuideModal();
    }
  }

  // ==========================================================================
  // Kopieer-acties
  // ==========================================================================

  async function handleCopyLink(gameId, moduleId, buttonEl, shortLabel) {
    const game = getGameById(gameId);
    if (!game) return;
    const mod = getModule(game, moduleId);
    if (!mod) return;
    state.selectedModules[gameId] = mod.id;

    const ok = await copyToClipboard(mod.playUrl);
    if (ok) {
      flashButtonCopied(buttonEl, shortLabel ? "Gekopieerd" : "Gekopieerd!");
      showToast(`Speellink gekopieerd: ${mod.label}`, null, null, buttonEl);
    }
  }

  async function handleCopyEmbed(gameId, moduleId, buttonEl, shortLabel) {
    const game = getGameById(gameId);
    if (!game) return;
    const mod = getModule(game, moduleId);
    if (!mod) return;
    state.selectedModules[gameId] = mod.id;

    const ok = await copyToClipboard(mod.embedCode);
    if (ok) {
      flashButtonCopied(buttonEl, shortLabel ? "Gekopieerd" : "Gekopieerd!");
      showToast(`Canvas-code gekopieerd: ${mod.label}`, game.id, mod.id, buttonEl);
    }
  }

  // ==========================================================================
  // Gedelegeerde Actie-Handler & Event Listeners
  // ==========================================================================

  function handleDelegatedAction(e) {
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    if (action === "go-home") {
      e.preventDefault();
      goToCollegesHome(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (action === "filter-roc") {
      state.rocFilter = actionEl.dataset.roc || "all";
      renderCollegesHomeView();
      return;
    }

    if (action === "open-college" || action === "back-to-college") {
      e.stopPropagation();
      const colId = actionEl.dataset.collegeId;
      if (colId) openCollegeView(colId, true);
      return;
    }

    if (action === "college-kd-status") {
      state.collegeKdStatus = actionEl.dataset.status || "all";
      renderCollegeDetailView();
      return;
    }

    if (action === "toggle-college-expand") {
      state.collegeExpandGames = !state.collegeExpandGames;
      renderCollegeDetailView();
      return;
    }

    if (action === "open-kd") {
      // Voorkom dubbele afhandeling wanneer op een chip binnen een kaart wordt geklikt
      if (e.target.closest("[data-action='open-college']")) return;
      const kdCode = actionEl.dataset.kdCode;
      const keepCol = actionEl.dataset.keepCollege === "true";
      openKdView(kdCode, keepCol, true);
      return;
    }

    if (action === "filter-kd") {
      const kdCode = actionEl.dataset.kdCode || "all";
      const nextKd = state.activeKd === kdCode ? "all" : kdCode;
      openKdView(nextKd, Boolean(state.activeCollege), true);
      return;
    }

    const gameId = actionEl.dataset.gameId;
    const moduleId = actionEl.dataset.moduleId || null;
    if (!gameId) return;

    if (action === "play") {
      openPlayerModal(gameId, moduleId, actionEl);
    } else if (action === "copy-link") {
      handleCopyLink(gameId, moduleId, actionEl, true);
    } else if (action === "copy-embed") {
      handleCopyEmbed(gameId, moduleId, actionEl, true);
    } else if (action === "open-guide") {
      openGuideModal(gameId, moduleId, actionEl);
    }
  }

  function bindEvents() {
    if (els.brandHomeLink) {
      els.brandHomeLink.addEventListener("click", (e) => {
        e.preventDefault();
        goToCollegesHome(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (els.headerCollegesBtn) {
      els.headerCollegesBtn.addEventListener("click", () => {
        goToCollegesHome(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (els.modeBtnColleges) {
      els.modeBtnColleges.addEventListener("click", () => {
        goToCollegesHome(true);
      });
    }

    if (els.modeBtnAllGames) {
      els.modeBtnAllGames.addEventListener("click", () => {
        switchToAllGamesView(true);
      });
    }

    if (els.categoryTabs) {
      els.categoryTabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-category]");
        if (!btn) return;
        state.viewMode = "all-games";
        state.activeCategory = btn.dataset.category || "all";
        syncUrlParams(false);
        renderDashboard();
      });
    }

    if (els.kdFilterSelect) {
      els.kdFilterSelect.addEventListener("change", () => {
        const chosen = els.kdFilterSelect.value || "all";
        if (chosen === "all") {
          if (state.activeCollege) {
            state.activeKd = "all";
            els.kdFilterSelect.classList.remove("is-filtered");
            syncUrlParams(true);
            renderDashboard();
          } else {
            goToCollegesHome(true);
          }
        } else {
          openKdView(chosen, false, true);
        }
      });
    }

    // Direct KD Zoekveld + Live Autocomplete + "Zoek KD" knop
    if (els.searchInput) {
      els.searchInput.addEventListener("input", () => {
        const val = els.searchInput.value;
        state.searchQuery = val;
        if (val.trim().length > 0 && state.activeKd !== "all") {
          state.activeKd = "all";
          if (els.kdFilterSelect) {
            els.kdFilterSelect.value = "all";
            els.kdFilterSelect.classList.remove("is-filtered");
          }
        }
        if (els.searchClear) {
          els.searchClear.classList.toggle("visible", val.length > 0);
        }
        renderAutocomplete(false);
        syncUrlParams(false);
        renderDashboard();
      });

      els.searchInput.addEventListener("focus", () => {
        if (els.searchInput.value.trim().length > 0) {
          renderAutocomplete(true);
        }
      });
    }

    if (els.autocompleteList) {
      els.autocompleteList.addEventListener("click", (e) => {
        const item = e.target.closest("[data-ac-kd]");
        if (!item) return;
        const kdCode = item.dataset.acKd;
        if (kdCode) {
          openKdView(kdCode, false, true);
        }
      });
    }

    if (els.kdSearchForm) {
      els.kdSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const raw = (els.searchInput && els.searchInput.value.trim()) || "";
        if (!raw) {
          if (els.searchInput) els.searchInput.focus();
          renderAutocomplete(true);
          return;
        }

        // Exacte KD-code match (bijv. "23458" of "KD 23318") -> spring direct naar dat KD
        const cleanedCode = raw.replace(/^kd[\s\-:]*/i, "").trim();
        const exactKd = allKds.find(
          (k) => k.code.toLowerCase() === cleanedCode.toLowerCase()
        );
        if (exactKd) {
          openKdView(exactKd.code, false, true);
          return;
        }

        // Enkele unieke KD-match -> spring direct naar dat KD
        const matchingKds = allKds.filter((k) => matchesKdItem(k, raw));
        const matchingGames = games.filter((g) => matchesGame(g, raw, true));
        if (matchingKds.length === 1 && matchingGames.length <= 1) {
          openKdView(matchingKds[0].code, false, true);
          return;
        }

        closeAutocomplete();
        state.activeKd = "all";
        state.searchQuery = raw;
        syncUrlParams(true);
        renderDashboard();
        if (els.viewContextHeader) {
          els.viewContextHeader.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    if (els.searchClear) {
      els.searchClear.addEventListener("click", () => {
        state.searchQuery = "";
        if (els.searchInput) {
          els.searchInput.value = "";
          els.searchInput.focus();
        }
        els.searchClear.classList.remove("visible");
        closeAutocomplete();
        syncUrlParams(false);
        renderDashboard();
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".kd-search-input-wrap") && !e.target.closest("#kd-search-submit-btn")) {
        closeAutocomplete();
      }
    });

    if (els.filterStatusReset) {
      els.filterStatusReset.addEventListener("click", () => goToCollegesHome(true));
    }

    if (els.viewContextHeader) {
      els.viewContextHeader.addEventListener("click", handleDelegatedAction);
    }
    if (els.gamesGrid) {
      els.gamesGrid.addEventListener("click", handleDelegatedAction);

      els.gamesGrid.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const playMedia = e.target.closest(".tile-media[data-action='play']");
        if (playMedia) {
          e.preventDefault();
          openPlayerModal(playMedia.dataset.gameId, playMedia.dataset.moduleId, playMedia);
          return;
        }
        const kdCard = e.target.closest(".kd-card.is-playable[data-action='open-kd']");
        if (kdCard && e.target === kdCard) {
          e.preventDefault();
          openKdView(kdCard.dataset.kdCode, kdCard.dataset.keepCollege === "true", true);
        }
      });
    }

    window.addEventListener("popstate", () => {
      readStateFromUrl(false);
      renderDashboard();
    });

    // Live Speler Modal events
    function bindIframeLoad(iframeEl) {
      iframeEl.addEventListener("load", () => {
        if (state.playerGameId) {
          els.playerLoader.classList.add("hidden");
        }
      });
    }

    bindIframeLoad(els.playerIframe);

    if (els.playerTabsBar) {
      els.playerTabsBar.addEventListener("click", (e) => {
        const tabBtn = e.target.closest(".player-tab[data-module-id]");
        if (!tabBtn || !state.playerGameId) return;
        state.selectedModules[state.playerGameId] = tabBtn.dataset.moduleId;
        updatePlayerView();
      });
    }

    if (els.playerReloadBtn) {
      els.playerReloadBtn.addEventListener("click", () => {
        const game = getGameById(state.playerGameId);
        if (!game) return;
        const mod = getModule(game, state.selectedModules[game.id]);
        if (!mod) return;
        els.playerLoader.classList.remove("hidden");
        const freshIframe = document.createElement("iframe");
        freshIframe.id = "player-iframe";
        freshIframe.className = "player-iframe";
        freshIframe.title = els.playerIframe.title;
        freshIframe.allow = "autoplay; fullscreen; clipboard-write";
        freshIframe.allowFullscreen = true;
        bindIframeLoad(freshIframe);
        freshIframe.src = mod.playUrl;
        els.playerIframe.replaceWith(freshIframe);
        els.playerIframe = freshIframe;
      });
    }

    els.playerCopyLinkBtn.addEventListener("click", () => {
      if (state.playerGameId) {
        handleCopyLink(
          state.playerGameId,
          state.selectedModules[state.playerGameId],
          els.playerCopyLinkBtn,
          false
        );
      }
    });

    els.playerCopyEmbedBtn.addEventListener("click", () => {
      if (state.playerGameId) {
        handleCopyEmbed(
          state.playerGameId,
          state.selectedModules[state.playerGameId],
          els.playerCopyEmbedBtn,
          false
        );
      }
    });

    if (els.playerCanvasGuideBtn) {
      els.playerCanvasGuideBtn.addEventListener("click", (e) => {
        if (!state.playerGameId) return;
        openGuideModal(
          state.playerGameId,
          state.selectedModules[state.playerGameId],
          e.currentTarget
        );
      });
    }

    els.playerFullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement && els.playerDialog.requestFullscreen) {
        els.playerDialog.requestFullscreen().catch(() => {});
      } else if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    });

    document.addEventListener("fullscreenchange", () => {
      if (!els.playerFullscreenLabel) return;
      els.playerFullscreenLabel.textContent = document.fullscreenElement
        ? "Sluit volledig scherm"
        : "Volledig scherm";
    });

    els.playerCloseBtn.addEventListener("click", closePlayerModal);
    els.playerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.playerBackdrop) closePlayerModal();
    });

    // Canvas-handleiding Modal events
    if (els.guideHeaderOpenBtn) {
      els.guideHeaderOpenBtn.addEventListener("click", (e) => openGuideModal(null, null, e.currentTarget));
    }
    if (els.guideStepsOpenBtn) {
      els.guideStepsOpenBtn.addEventListener("click", (e) => openGuideModal(null, null, e.currentTarget));
    }

    els.guideModuleSelect.addEventListener("change", () => {
      if (!state.guideGameId) return;
      state.selectedModules[state.guideGameId] = els.guideModuleSelect.value;
      updateGuideModalGameSection();
    });

    els.guideCopyLinkBtn.addEventListener("click", () => {
      if (state.guideGameId) {
        handleCopyLink(
          state.guideGameId,
          state.selectedModules[state.guideGameId],
          els.guideCopyLinkBtn,
          false
        );
      }
    });

    els.guideCopyEmbedBtn.addEventListener("click", () => {
      if (state.guideGameId) {
        handleCopyEmbed(
          state.guideGameId,
          state.selectedModules[state.guideGameId],
          els.guideCopyEmbedBtn,
          false
        );
      }
    });

    els.guideCloseBtn.addEventListener("click", closeGuideModal);
    if (els.guideFooterCloseBtn) {
      els.guideFooterCloseBtn.addEventListener("click", closeGuideModal);
    }
    els.guideBackdrop.addEventListener("click", (e) => {
      if (e.target === els.guideBackdrop) {
        closeGuideModal();
        return;
      }
      const shotBtn = e.target.closest(".guide-shot-btn[data-zoom-src]");
      if (shotBtn) {
        openImageZoom(shotBtn);
      }
    });

    // Schermafbeelding Vergroten Modal (Lightbox) events
    if (els.zoomCloseBtn) {
      els.zoomCloseBtn.addEventListener("click", () => closeImageZoom(false));
    }
    if (els.zoomPrevBtn) {
      els.zoomPrevBtn.addEventListener("click", () => renderZoomShot(state.zoomIndex - 1));
    }
    if (els.zoomNextBtn) {
      els.zoomNextBtn.addEventListener("click", () => renderZoomShot(state.zoomIndex + 1));
    }
    if (els.zoomBackdrop) {
      els.zoomBackdrop.addEventListener("click", (e) => {
        if (e.target === els.zoomBackdrop) closeImageZoom(false);
      });
    }

    if (els.toastHelpBtn) {
      els.toastHelpBtn.addEventListener("click", () => {
        const gid = els.toastHelpBtn.dataset.gameId || null;
        const mid = els.toastHelpBtn.dataset.moduleId || null;
        els.toast.classList.remove("visible");
        openGuideModal(gid, mid, state.lastCopyTriggerEl || els.guideHeaderOpenBtn);
      });
    }

    window.addEventListener("hashchange", syncGuideWithHash);

    // Sneltoetsen (Tab focus-trap, Escape sluit bovenste modal, pijltjes in zoom, '/' focust KD-zoekveld)
    document.addEventListener("keydown", (e) => {
      const zoomOpen = Boolean(els.zoomBackdrop && els.zoomBackdrop.classList.contains("open"));
      const guideOpen = Boolean(els.guideBackdrop && els.guideBackdrop.classList.contains("open"));
      const playerOpen = Boolean(els.playerBackdrop && els.playerBackdrop.classList.contains("open"));

      if (e.key === "Tab") {
        if (zoomOpen) {
          trapFocusInDialog(e, els.zoomDialog);
        } else if (guideOpen) {
          trapFocusInDialog(e, els.guideDialog);
        } else if (playerOpen) {
          trapFocusInDialog(e, els.playerDialog);
        }
        return;
      }

      if (zoomOpen && e.key === "ArrowLeft") {
        e.preventDefault();
        renderZoomShot(state.zoomIndex - 1);
        return;
      }
      if (zoomOpen && e.key === "ArrowRight") {
        e.preventDefault();
        renderZoomShot(state.zoomIndex + 1);
        return;
      }

      if (e.key === "Escape") {
        if (zoomOpen) {
          closeImageZoom(false);
        } else if (guideOpen) {
          closeGuideModal();
        } else if (playerOpen) {
          closePlayerModal();
        } else if (els.autocompleteList && !els.autocompleteList.hidden) {
          closeAutocomplete();
        }
        return;
      }

      const modalOpen = zoomOpen || guideOpen || playerOpen;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (
        !modalOpen &&
        e.key === "/" &&
        tag !== "INPUT" &&
        tag !== "TEXTAREA" &&
        tag !== "SELECT"
      ) {
        e.preventDefault();
        if (els.searchInput) els.searchInput.focus();
      }
    });
  }

  updateHeroStats();
  renderKdSelect();
  renderCategoryTabs();
  readStateFromUrl(true);
  renderDashboard();
  bindEvents();
  syncGuideWithHash();
})();
