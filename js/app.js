/**
 * ROC van Amsterdam — Onderwijsgames Dashboard
 * Via elke tegel zijn alle onderwijsgames direct aanklikbaar om:
 * 1) Direct als voorbeeld te spelen
 * 2) De directe speellink te kopiëren
 * 3) De kant-en-klare Canvas embed-code te kopiëren
 */

(function () {
  "use strict";

  const categories = window.GAME_CATEGORIES || [];
  const games = window.GAMES_CATALOG || [];

  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedModules: {}, // gameId -> laatst gekozen moduleId
    playerGameId: null,
    guideGameId: null,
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
    searchInput: document.getElementById("game-search-input"),
    searchClear: document.getElementById("game-search-clear"),
    gamesGrid: document.getElementById("games-grid"),

    // Live Speler Modal
    playerBackdrop: document.getElementById("player-modal-backdrop"),
    playerDialog: document.getElementById("player-dialog"),
    playerTitle: document.getElementById("player-modal-title"),
    playerModuleSelect: document.getElementById("player-module-select"),
    playerTabsBar: document.getElementById("player-tabs-bar"),
    playerCopyLinkBtn: document.getElementById("player-copy-link-btn"),
    playerCopyEmbedBtn: document.getElementById("player-copy-embed-btn"),
    playerFullscreenBtn: document.getElementById("player-fullscreen-btn"),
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
    play: '<svg viewBox="0 0 20 20" fill="currentColor" width="15" height="15" aria-hidden="true"><path d="M6.3 3.84A1.5 1.5 0 0 0 4 5.11v9.78a1.5 1.5 0 0 0 2.3 1.27l7.74-4.89a1.5 1.5 0 0 0 0-2.54L6.3 3.84Z"/></svg>',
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

  // Klembord-kopieerfunctie met fallback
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

  function matchesGame(game, query) {
    if (state.activeCategory !== "all" && game.category !== state.activeCategory) {
      return false;
    }
    if (!query) return true;

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const haystack = [
      game.title,
      game.categoryLabel,
      game.college,
      game.level,
      game.description,
      game.keywords || "",
      ...(game.features || []),
      ...(game.modules || []).map((m) => `${m.label} ${m.badge || ""}`)
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((t) => haystack.includes(t));
  }

  function moduleMatchesQuery(mod, query) {
    if (!query || query.length < 2) return false;
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const text = `${mod.label} ${mod.badge || ""}`.toLowerCase();
    return terms.every((t) => text.includes(t));
  }

  // Tegel-grid renderen met direct aanklikbare lijst van ALLE onderwijsgames per tegel
  function renderGamesGrid() {
    if (!els.gamesGrid) return;
    const query = state.searchQuery.trim();
    const filtered = games.filter((g) => matchesGame(g, query));

    if (filtered.length === 0) {
      els.gamesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Geen games gevonden voor deze zoekopdracht</h3>
          <p>Probeer een andere zoekterm of toon direct weer alle onderwijsgames.</p>
          <button type="button" class="btn-reset-filter" id="reset-filters-btn">
            Toon alle ${games.length} tegels
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "all";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          if (els.searchClear) els.searchClear.classList.remove("visible");
          renderCategoryTabs();
          renderGamesGrid();
        });
      }
      return;
    }

    els.gamesGrid.innerHTML = filtered
      .map((game) => {
        const featuresHtml = (game.features || [])
          .map((f) => `<span class="feature-tag">${escapeHtml(f)}</span>`)
          .join("");

        const defaultMod = game.modules[0];

        const gameRowsHtml = (game.modules || [])
          .map((mod) => {
            const isMatch = moduleMatchesQuery(mod, query);
            const hubClass = mod.isHub ? "is-hub" : "";
            const matchClass = isMatch ? "is-match" : "";
            const badgeHtml = mod.badge
              ? `<span class="game-row-badge ${mod.isHub ? "hub-badge" : ""}">${escapeHtml(mod.badge)}</span>`
              : "";

            return `
              <li class="tile-game-row ${hubClass} ${matchClass}">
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
          <article class="game-tile" id="tile-${escapeHtml(game.id)}" data-game-id="${escapeHtml(game.id)}">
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
                alt="${escapeHtml(game.imageAlt)}"
                width="1120"
                height="630">
              <div class="tile-badges-top">
                <span class="tile-domain-badge">${escapeHtml(game.categoryLabel)}</span>
                <span class="tile-level-badge">${escapeHtml(game.level)}</span>
              </div>
              <span class="tile-play-pill">
                <span class="play-dot">${ICONS.play}</span>
                <span>Open speler (${game.modules.length} ${game.modules.length === 1 ? "game" : "games"})</span>
              </span>
            </div>

            <div class="tile-body">
              <div class="tile-header">
                <span class="tile-college">${escapeHtml(game.college)}</span>
                <h2 class="tile-title">${escapeHtml(game.title)}</h2>
              </div>

              <p class="tile-desc">${escapeHtml(game.description)}</p>

              <div class="tile-features" aria-label="Kenmerken">
                ${featuresHtml}
              </div>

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

                <ul class="tile-games-list" aria-label="Onderwijsgames binnen ${escapeHtml(game.title)}">
                  ${gameRowsHtml}
                </ul>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // Live Game Speler Modal (met klikbare tabs voor alle games van de tegel)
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

    // Verberg oude native select als onze klikbare tab-balk actief is
    if (els.playerModuleSelect) {
      els.playerModuleSelect.style.display = "none";
    }

    renderPlayerTabs(game, mod);

    els.playerLoader.classList.remove("hidden");
    els.playerIframe.src = mod.playUrl;
  }

  function openPlayerModal(gameId, moduleId) {
    const game = getGameById(gameId);
    if (!game) return;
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

  function openGuideModal(gameId, moduleId) {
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
      renderCategoryTabs();
      renderGamesGrid();
    });

    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      els.searchClear.classList.toggle("visible", state.searchQuery.length > 0);
      renderGamesGrid();
    });

    els.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      els.searchInput.focus();
      renderGamesGrid();
    });

    // Kliks op elke tegel en op elke individuele onderwijsgame binnen de tegel
    els.gamesGrid.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const gameId = actionEl.dataset.gameId;
      const moduleId = actionEl.dataset.moduleId || null;
      if (!gameId) return;

      if (action === "play") {
        openPlayerModal(gameId, moduleId);
      } else if (action === "copy-link") {
        handleCopyLink(gameId, moduleId, actionEl, true);
      } else if (action === "copy-embed") {
        handleCopyEmbed(gameId, moduleId, actionEl, true);
      } else if (action === "open-guide") {
        openGuideModal(gameId, moduleId);
      }
    });

    els.gamesGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const mediaEl = e.target.closest(".tile-media[data-action='play']");
      if (!mediaEl) return;
      e.preventDefault();
      openPlayerModal(mediaEl.dataset.gameId, mediaEl.dataset.moduleId);
    });

    // Live Speler Modal events
    els.playerIframe.addEventListener("load", () => {
      if (state.playerGameId) {
        els.playerLoader.classList.add("hidden");
      }
    });

    if (els.playerTabsBar) {
      els.playerTabsBar.addEventListener("click", (e) => {
        const tabBtn = e.target.closest(".player-tab[data-module-id]");
        if (!tabBtn || !state.playerGameId) return;
        state.selectedModules[state.playerGameId] = tabBtn.dataset.moduleId;
        updatePlayerView();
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

    els.playerCloseBtn.addEventListener("click", closePlayerModal);
    els.playerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.playerBackdrop) closePlayerModal();
    });

    // Canvas-Uitleg Modal events
    if (els.guideHeaderOpenBtn) {
      els.guideHeaderOpenBtn.addEventListener("click", () => openGuideModal(null));
    }
    if (els.guideStepsOpenBtn) {
      els.guideStepsOpenBtn.addEventListener("click", () => openGuideModal(null));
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
        openGuideModal(gid);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.guideBackdrop.classList.contains("open")) {
          closeGuideModal();
        } else if (els.playerBackdrop.classList.contains("open")) {
          closePlayerModal();
        }
      }
    });
  }

  updateHeroStats();
  renderCategoryTabs();
  renderGamesGrid();
  bindEvents();
})();
