/**
 * ROC van Amsterdam — Onderwijsgames Dashboard
 * Geoptimaliseerde logica voor filteren, zoeken, URL deep-linking,
 * direct aanklikbare game-tegels, ingebouwde speler en 1-klik kopiëren.
 */

(function () {
  "use strict";

  const categories = window.GAME_CATEGORIES || [];
  const games = window.GAMES_CATALOG || [];

  const state = {
    activeCategory: "all",
    activeKd: "all",
    searchQuery: "",
    selectedModules: {},
    playerGameId: null,
    guideGameId: null,
    lastTriggerEl: null,
    toastTimer: null
  };

  games.forEach((game) => {
    if (game.modules && game.modules.length > 0) {
      state.selectedModules[game.id] = game.modules[0].id;
    }
  });

  // DOM-referenties
  const els = {
    statGamesCount: document.getElementById("stat-games-count"),
    statModulesCount: document.getElementById("stat-modules-count"),
    categoryTabs: document.getElementById("category-tabs"),
    kdFilterSelect: document.getElementById("kd-filter-select"),
    searchInput: document.getElementById("game-search-input"),
    searchClear: document.getElementById("game-search-clear"),
    filterStatus: document.getElementById("filter-status"),
    filterStatusText: document.getElementById("filter-status-text"),
    filterStatusReset: document.getElementById("filter-status-reset"),
    gamesGrid: document.getElementById("games-grid"),

    // Live Speler Modal
    playerBackdrop: document.getElementById("player-modal-backdrop"),
    playerDialog: document.getElementById("player-dialog"),
    playerTitle: document.getElementById("player-modal-title"),
    playerTabsBar: document.getElementById("player-tabs-bar"),
    playerReloadBtn: document.getElementById("player-reload-btn"),
    playerCopyLinkBtn: document.getElementById("player-copy-link-btn"),
    playerCopyEmbedBtn: document.getElementById("player-copy-embed-btn"),
    playerFullscreenBtn: document.getElementById("player-fullscreen-btn"),
    playerFullscreenLabel: document.getElementById("player-fullscreen-label"),
    playerNewTabLink: document.getElementById("player-newtab-link"),
    playerCloseBtn: document.getElementById("player-close-btn"),
    playerIframe: document.getElementById("player-iframe"),
    playerLoader: document.getElementById("player-loader"),

    // Canvas Uitleg & Embed Modal
    guideBackdrop: document.getElementById("guide-modal-backdrop"),
    guideHeaderOpenBtn: document.getElementById("open-canvas-guide-btn"),
    guideStepsOpenBtn: document.getElementById("steps-open-guide-btn"),
    guideCloseBtn: document.getElementById("guide-close-btn"),
    guideGameBox: document.getElementById("guide-selected-game-box"),
    guideGameTitle: document.getElementById("guide-game-title"),
    guideModuleSelectWrap: document.getElementById("guide-module-select-wrap"),
    guideModuleSelect: document.getElementById("guide-module-select"),
    guideTeacherTip: document.getElementById("guide-teacher-tip"),
    guideCopyLinkBtn: document.getElementById("guide-copy-link-btn"),
    guideCopyEmbedBtn: document.getElementById("guide-copy-embed-btn"),
    guideCodePreview: document.getElementById("guide-code-preview"),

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

  // URL-synchronisatie (zodat docenten/teams bijv. ?vak=retail of ?kd=23458 kunnen delen)
  function syncUrlParams() {
    if (!window.history || !window.history.replaceState) return;
    const url = new URL(window.location.href);
    if (state.activeCategory && state.activeCategory !== "all") {
      url.searchParams.set("vak", state.activeCategory);
    } else {
      url.searchParams.delete("vak");
    }
    if (state.activeKd && state.activeKd !== "all") {
      url.searchParams.set("kd", state.activeKd);
    } else {
      url.searchParams.delete("kd");
    }
    const q = state.searchQuery.trim();
    if (q) {
      url.searchParams.set("zoek", q);
    } else {
      url.searchParams.delete("zoek");
    }
    window.history.replaceState(null, "", url.toString());
  }

  function applyInitialUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const vak = params.get("vak");
    if (vak && categories.some((c) => c.id === vak)) {
      state.activeCategory = vak;
    }
    const kd = params.get("kd");
    if (kd && games.some((g) => g.kdCode === kd)) {
      state.activeKd = kd;
    }
    const zoek = params.get("zoek");
    if (zoek) {
      state.searchQuery = zoek;
      if (els.searchInput) els.searchInput.value = zoek;
      if (els.searchClear) els.searchClear.classList.add("visible");
    }
    const openGame = params.get("game");
    const openMod = params.get("module");
    if (openGame && getGameById(openGame)) {
      window.setTimeout(() => openPlayerModal(openGame, openMod), 100);
    }
  }

  function updateHeroStats() {
    if (els.statGamesCount) {
      els.statGamesCount.textContent = String(games.length);
    }
    if (els.statModulesCount) {
      const totalItems = games.reduce(
        (sum, g) => sum + ((g.modules && g.modules.length) || 0),
        0
      );
      els.statModulesCount.textContent = String(totalItems);
    }
  }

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

  function showToast(message, gameIdForHelp) {
    if (!els.toast || !els.toastMessage) return;
    clearTimeout(state.toastTimer);
    els.toastMessage.textContent = message;

    if (els.toastHelpBtn) {
      if (gameIdForHelp) {
        els.toastHelpBtn.style.display = "inline-block";
        els.toastHelpBtn.dataset.gameId = gameIdForHelp;
      } else {
        els.toastHelpBtn.style.display = "none";
        els.toastHelpBtn.dataset.gameId = "";
      }
    }

    els.toast.classList.add("visible");
    state.toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("visible");
    }, 4200);
  }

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

  function getUniqueKds() {
    const map = new Map();
    games.forEach((g) => {
      if (!g.kdCode || !g.kdLabel) return;
      if (!map.has(g.kdCode)) {
        map.set(g.kdCode, { code: g.kdCode, label: g.kdLabel, count: 0 });
      }
      map.get(g.kdCode).count += 1;
    });
    return Array.from(map.values()).sort((a, b) => {
      const aNum = /^\d+$/.test(a.code);
      const bNum = /^\d+$/.test(b.code);
      if (aNum && bNum) return a.code.localeCompare(b.code, "nl");
      if (aNum) return -1;
      if (bNum) return 1;
      return a.label.localeCompare(b.label, "nl");
    });
  }

  function renderKdSelect() {
    if (!els.kdFilterSelect) return;
    const kds = getUniqueKds();
    const options = [
      `<option value="all">Alle kwalificatiedossiers (${games.length} tegels)</option>`,
      ...kds.map(
        (kd) =>
          `<option value="${escapeHtml(kd.code)}">${escapeHtml(kd.label)} (${kd.count} ${
            kd.count === 1 ? "tegel" : "tegels"
          })</option>`
      )
    ];
    els.kdFilterSelect.innerHTML = options.join("");
    els.kdFilterSelect.value = state.activeKd;
    els.kdFilterSelect.classList.toggle("is-filtered", state.activeKd !== "all");
  }

  function matchesGame(game, query) {
    if (state.activeCategory !== "all" && game.category !== state.activeCategory) {
      return false;
    }
    if (state.activeKd !== "all" && game.kdCode !== state.activeKd) {
      return false;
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

  function moduleMatchesQuery(mod, query) {
    if (!query || query.length < 2) return false;
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const text = `${mod.label} ${mod.badge || ""} ${mod.wp || ""}`.toLowerCase();
    return terms.every((t) => text.includes(t));
  }

  function resetAllFilters() {
    state.activeCategory = "all";
    state.activeKd = "all";
    state.searchQuery = "";
    if (els.searchInput) els.searchInput.value = "";
    if (els.searchClear) els.searchClear.classList.remove("visible");
    if (els.kdFilterSelect) {
      els.kdFilterSelect.value = "all";
      els.kdFilterSelect.classList.remove("is-filtered");
    }
    syncUrlParams();
    renderCategoryTabs();
    renderGamesGrid();
  }

  function updateFilterStatus(filtered) {
    if (!els.filterStatus || !els.filterStatusText) return;
    const isFiltered =
      state.activeCategory !== "all" ||
      state.activeKd !== "all" ||
      state.searchQuery.trim().length > 0;
    if (!isFiltered) {
      els.filterStatus.hidden = true;
      return;
    }

    const totalVisibleModules = filtered.reduce(
      (sum, g) => sum + ((g.modules && g.modules.length) || 0),
      0
    );
    const catObj = categories.find((c) => c.id === state.activeCategory);
    const kdObj = getUniqueKds().find((k) => k.code === state.activeKd);
    const parts = [];
    if (state.activeCategory !== "all" && catObj) {
      parts.push(`Vakgebied: ${catObj.label}`);
    }
    if (state.activeKd !== "all" && kdObj) {
      parts.push(kdObj.label);
    }
    if (state.searchQuery.trim()) {
      parts.push(`Zoekterm: "${state.searchQuery.trim()}"`);
    }
    els.filterStatusText.textContent = `${filtered.length} ${
      filtered.length === 1 ? "tegel" : "tegels"
    } · ${totalVisibleModules} aanklikbare games (${parts.join(" · ")})`;
    els.filterStatus.hidden = false;
  }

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

  function renderGamesGrid() {
    if (!els.gamesGrid) return;
    const query = state.searchQuery.trim();
    const filtered = games.filter((g) => matchesGame(g, query));
    updateFilterStatus(filtered);

    if (filtered.length === 0) {
      els.gamesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Geen games gevonden voor deze filtercombinatie</h3>
          <p>Probeer een ander kwalificatiedossier, vakgebied of zoekterm, of toon direct weer alle onderwijsgames.</p>
          <button type="button" class="btn-reset-filter" id="reset-filters-btn">
            Toon alle ${games.length} tegels
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
      return;
    }

    const nonWideCount = filtered.filter((g) => !g.wideTile).length;
    const canUseWideTile = filtered.length === 1 || nonWideCount % 2 === 0;

    els.gamesGrid.innerHTML = filtered
      .map((game, idx) => {
        const featuresHtml = (game.features || [])
          .map((f) => `<span class="feature-tag">${escapeHtml(f)}</span>`)
          .join("");

        const kdPillHtml = game.kdCode
          ? `<button type="button" class="tile-kd-pill" data-action="filter-kd" data-kd-code="${escapeHtml(
              game.kdCode
            )}" title="Filter op ${escapeHtml(game.kdLabel || game.kdCode)}">${escapeHtml(
              game.kdLabel || `KD ${game.kdCode}`
            )}</button>`
          : "";

        const kdDetailsHtml = renderKdDetailsBox(game);

        const defaultMod = game.modules[0];
        const isWide = filtered.length === 1 || Boolean(game.wideTile && canUseWideTile);
        const spanHubFull = isWide && game.modules.length % 2 === 1;
        const fetchPriorityAttr = idx < 2 ? ' fetchpriority="high"' : "";

        const collegeLogoHtml = game.collegeLogo
          ? `<img src="${escapeHtml(game.collegeLogo)}" alt="" class="college-mini-logo" width="18" height="18" aria-hidden="true">`
          : "";

        const gameRowsHtml = (game.modules || [])
          .map((mod, mIdx) => {
            const isMatch = moduleMatchesQuery(mod, query);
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
                  alt="${escapeHtml(game.imageAlt)}"${fetchPriorityAttr}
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
                  ${game.teacherUrl ? '<a class="tile-help-link" target="_blank" rel="noopener noreferrer" href="' + escapeHtml(game.teacherUrl) + '">Alle links en embedcodes ↗</a>' : ''}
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
                  class="tile-help-link"
                  id="embed-help-btn-${escapeHtml(game.id)}"
                  data-action="open-guide"
                  data-game-id="${escapeHtml(game.id)}"
                  title="Uitleg en opties voor plaatsen in Canvas">
                  ${ICONS.help}
                  <span>Canvas-uitleg</span>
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

  function openPlayerModal(gameId, moduleId, triggerEl) {
    const game = getGameById(gameId);
    if (!game) return;
    state.lastTriggerEl = triggerEl || document.activeElement;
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
    document.body.classList.remove("modal-open");
    els.playerIframe.src = "about:blank";
    state.playerGameId = null;
    if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === "function") {
      state.lastTriggerEl.focus();
    }
  }

  // ==========================================================================
  // Visuele Canvas-Uitleg & Embed Modal
  // ==========================================================================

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
    state.lastTriggerEl = triggerEl || document.activeElement;
    state.guideGameId = gameId || null;
    if (gameId && moduleId) {
      state.selectedModules[gameId] = moduleId;
    }
    updateGuideModalGameSection();
    els.guideBackdrop.classList.add("open");
    document.body.classList.add("modal-open");
    els.guideCloseBtn.focus();
  }

  function closeGuideModal() {
    if (!els.guideBackdrop.classList.contains("open")) return;
    els.guideBackdrop.classList.remove("open");
    if (!els.playerBackdrop.classList.contains("open")) {
      document.body.classList.remove("modal-open");
    }
    state.guideGameId = null;
    if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === "function") {
      state.lastTriggerEl.focus();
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
      showToast(`Speellink gekopieerd: ${mod.label}`, null);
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
      showToast(`Canvas-code gekopieerd: ${mod.label}`, game.id);
    }
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================

  function bindEvents() {
    els.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category || "all";
      syncUrlParams();
      renderCategoryTabs();
      renderGamesGrid();
    });

    if (els.kdFilterSelect) {
      els.kdFilterSelect.addEventListener("change", () => {
        state.activeKd = els.kdFilterSelect.value || "all";
        els.kdFilterSelect.classList.toggle("is-filtered", state.activeKd !== "all");
        syncUrlParams();
        renderGamesGrid();
      });
    }

    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      els.searchClear.classList.toggle("visible", state.searchQuery.length > 0);
      syncUrlParams();
      renderGamesGrid();
    });

    els.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      els.searchInput.focus();
      syncUrlParams();
      renderGamesGrid();
    });

    if (els.filterStatusReset) {
      els.filterStatusReset.addEventListener("click", resetAllFilters);
    }

    // Tegels & individuele onderwijsgame-rijen
    els.gamesGrid.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const action = actionEl.dataset.action;

      if (action === "filter-kd") {
        const kdCode = actionEl.dataset.kdCode || "all";
        state.activeCategory = "all";
        state.activeKd = state.activeKd === kdCode ? "all" : kdCode;
        syncUrlParams();
        renderCategoryTabs();
        renderKdSelect();
        renderGamesGrid();
        window.scrollTo({ top: 0, behavior: "smooth" });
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
    });

    els.gamesGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const mediaEl = e.target.closest(".tile-media[data-action='play']");
      if (!mediaEl) return;
      e.preventDefault();
      openPlayerModal(mediaEl.dataset.gameId, mediaEl.dataset.moduleId, mediaEl);
    });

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

    // Canvas-Uitleg Modal events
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
    els.guideBackdrop.addEventListener("click", (e) => {
      if (e.target === els.guideBackdrop) closeGuideModal();
    });

    if (els.toastHelpBtn) {
      els.toastHelpBtn.addEventListener("click", () => {
        const gid = els.toastHelpBtn.dataset.gameId || null;
        els.toast.classList.remove("visible");
        openGuideModal(gid, null, null);
      });
    }

    // Sneltoetsen (Escape sluit modal, '/' focust zoekveld)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.guideBackdrop.classList.contains("open")) {
          closeGuideModal();
        } else if (els.playerBackdrop.classList.contains("open")) {
          closePlayerModal();
        }
        return;
      }

      const modalOpen =
        els.guideBackdrop.classList.contains("open") ||
        els.playerBackdrop.classList.contains("open");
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
  applyInitialUrlParams();
  renderCategoryTabs();
  renderKdSelect();
  renderGamesGrid();
  bindEvents();
})();
