/**
 * ROC van Amsterdam — Onderwijsgames Dashboard
 * Interactieve logica voor filteren, live voorbeeld spelen en 1-klik kopiëren.
 */

(function () {
  "use strict";

  const categories = window.GAME_CATEGORIES || [];
  const games = window.GAMES_CATALOG || [];

  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedModules: {}, // gameId -> moduleId
    playerGameId: null,
    guideGameId: null,
    toastTimer: null
  };

  // Standaard geselecteerde module per game initialiseren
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

  // SVG Iconen
  const ICONS = {
    play: '<svg viewBox="0 0 20 20" fill="currentColor" width="17" height="17" aria-hidden="true"><path d="M6.3 3.84A1.5 1.5 0 0 0 4 5.11v9.78a1.5 1.5 0 0 0 2.3 1.27l7.74-4.89a1.5 1.5 0 0 0 0-2.54L6.3 3.84Z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    chevron: '<svg class="module-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd"/></svg>'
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

  function getSelectedModule(game) {
    if (!game || !game.modules || game.modules.length === 0) return null;
    const wantedId = state.selectedModules[game.id];
    return game.modules.find((m) => m.id === wantedId) || game.modules[0];
  }

  // Statistieken in hero bijwerken
  function updateHeroStats() {
    if (els.statGamesCount) {
      els.statGamesCount.textContent = String(games.length);
    }
    if (els.statModulesCount) {
      const totalPlayable = games.reduce((sum, g) => {
        // Tel unieke speellinks per game
        const uniqueUrls = new Set((g.modules || []).map((m) => m.playUrl));
        return sum + uniqueUrls.size;
      }, 0);
      els.statModulesCount.textContent = String(totalPlayable);
    }
  }

  // Klembord-kopieerfunctie met fallback
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Gebruik fallback hieronder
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
    }, 2300);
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

  // Categorie-tabs renderen
  function renderCategoryTabs() {
    if (!els.categoryTabs) return;
    const html = categories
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
    els.categoryTabs.innerHTML = html;
  }

  // Filterlogica op zoekterm + categorie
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
      ...(game.modules || []).map((m) => m.label)
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((t) => haystack.includes(t));
  }

  // Tegel-grid renderen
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
            Toon alle ${games.length} games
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
        const selectedMod = getSelectedModule(game);
        const hasMultipleModules = game.modules && game.modules.length > 1;

        const featuresHtml = (game.features || [])
          .map((f) => `<span class="feature-tag">${escapeHtml(f)}</span>`)
          .join("");

        let modulePickerHtml = "";
        if (hasMultipleModules) {
          const optionsHtml = game.modules
            .map(
              (m) =>
                `<option value="${escapeHtml(m.id)}" ${
                  m.id === selectedMod.id ? "selected" : ""
                }>${escapeHtml(m.label)}</option>`
            )
            .join("");

          modulePickerHtml = `
            <div class="module-picker">
              <label class="module-label" for="module-select-${escapeHtml(game.id)}">
                <span>Kies onderdeel / oefening:</span>
                <span class="module-count-pill">${game.modules.length} opties</span>
              </label>
              <div class="module-select-wrap">
                <select
                  id="module-select-${escapeHtml(game.id)}"
                  class="module-select"
                  data-action="select-module"
                  data-game-id="${escapeHtml(game.id)}">
                  ${optionsHtml}
                </select>
                ${ICONS.chevron}
              </div>
            </div>
          `;
        }

        return `
          <article class="game-tile" id="tile-${escapeHtml(game.id)}" data-game-id="${escapeHtml(game.id)}">
            <div
              class="tile-media"
              role="button"
              tabindex="0"
              aria-label="Speel voorbeeld van ${escapeHtml(game.title)}"
              data-action="play"
              data-game-id="${escapeHtml(game.id)}">
              <img
                src="${escapeHtml(game.image)}"
                alt="${escapeHtml(game.imageAlt)}"
                loading="lazy"
                width="1120"
                height="630">
              <div class="tile-badges-top">
                <span class="tile-domain-badge">${escapeHtml(game.categoryLabel)}</span>
                <span class="tile-level-badge">${escapeHtml(game.level)}</span>
              </div>
              <span class="tile-play-pill">
                <span class="play-dot">${ICONS.play}</span>
                <span>Speel voorbeeld</span>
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

              ${modulePickerHtml}

              <div class="tile-actions ${hasMultipleModules ? "" : "tile-actions-mt"}">
                <button
                  type="button"
                  class="btn-play-main"
                  id="play-btn-${escapeHtml(game.id)}"
                  data-action="play"
                  data-game-id="${escapeHtml(game.id)}">
                  ${ICONS.play}
                  <span>Speel voorbeeld</span>
                </button>

                <div class="btn-copy-row">
                  <button
                    type="button"
                    class="btn-copy"
                    id="copy-link-btn-${escapeHtml(game.id)}"
                    data-action="copy-link"
                    data-game-id="${escapeHtml(game.id)}"
                    title="Kopieer directe speellink voor studenten, Teams of het digibord">
                    ${ICONS.link}
                    <span>Kopieer link</span>
                  </button>

                  <button
                    type="button"
                    class="btn-copy"
                    id="copy-embed-btn-${escapeHtml(game.id)}"
                    data-action="copy-embed"
                    data-game-id="${escapeHtml(game.id)}"
                    title="Kopieer kant-en-klare embed-code voor Canvas">
                    ${ICONS.code}
                    <span>Canvas-code</span>
                  </button>

                  <button
                    type="button"
                    class="btn-embed-info"
                    id="embed-help-btn-${escapeHtml(game.id)}"
                    data-action="open-guide"
                    data-game-id="${escapeHtml(game.id)}"
                    aria-label="Uitleg en opties voor plaatsen in Canvas bij ${escapeHtml(game.title)}"
                    title="Uitleg & voorbeeld voor plaatsen in Canvas">
                    ${ICONS.help}
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Synchroniseer geselecteerde module op tegel indien gewijzigd in modal
  function syncTileSelect(gameId) {
    const selectEl = document.getElementById(`module-select-${gameId}`);
    if (selectEl && state.selectedModules[gameId]) {
      selectEl.value = state.selectedModules[gameId];
    }
  }

  // ==========================================================================
  // Live Game Speler Modal
  // ==========================================================================

  function updatePlayerView() {
    const game = getGameById(state.playerGameId);
    if (!game) return;
    const mod = getSelectedModule(game);
    if (!mod) return;

    els.playerTitle.textContent = game.title;
    els.playerNewTabLink.href = mod.playUrl;

    if (game.modules.length > 1) {
      els.playerModuleSelect.style.display = "inline-block";
      els.playerModuleSelect.innerHTML = game.modules
        .map(
          (m) =>
            `<option value="${escapeHtml(m.id)}" ${
              m.id === mod.id ? "selected" : ""
            }>${escapeHtml(m.label)}</option>`
        )
        .join("");
    } else {
      els.playerModuleSelect.style.display = "none";
      els.playerModuleSelect.innerHTML = "";
    }

    els.playerLoader.classList.remove("hidden");
    els.playerIframe.src = mod.playUrl;
  }

  function openPlayerModal(gameId) {
    const game = getGameById(gameId);
    if (!game) return;
    state.playerGameId = gameId;
    updatePlayerView();
    els.playerBackdrop.classList.add("open");
    document.body.classList.add("modal-open");
    els.playerCloseBtn.focus();
  }

  function closePlayerModal() {
    if (!els.playerBackdrop.classList.contains("open")) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    els.playerBackdrop.classList.remove("open");
    document.body.classList.remove("modal-open");
    // Stop eventuele game-audio direct
    els.playerIframe.src = "about:blank";
    const prevGameId = state.playerGameId;
    state.playerGameId = null;
    if (prevGameId) {
      const btn = document.getElementById(`play-btn-${prevGameId}`);
      if (btn) btn.focus();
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

    const mod = getSelectedModule(game);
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

  function openGuideModal(gameId) {
    state.guideGameId = gameId || null;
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

  async function handleCopyLink(gameId, buttonEl) {
    const game = getGameById(gameId);
    if (!game) return;
    const mod = getSelectedModule(game);
    if (!mod) return;

    const ok = await copyToClipboard(mod.playUrl);
    if (ok) {
      flashButtonCopied(buttonEl, "Gekopieerd!");
      showToast(`Speellink voor '${game.title}' gekopieerd!`, null);
    }
  }

  async function handleCopyEmbed(gameId, buttonEl) {
    const game = getGameById(gameId);
    if (!game) return;
    const mod = getSelectedModule(game);
    if (!mod) return;

    const ok = await copyToClipboard(mod.embedCode);
    if (ok) {
      flashButtonCopied(buttonEl, "Gekopieerd!");
      showToast(`Canvas-code voor '${game.title}' gekopieerd!`, game.id);
    }
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================

  function bindEvents() {
    // Categorie-tabs
    els.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category || "all";
      renderCategoryTabs();
      renderGamesGrid();
    });

    // Zoekveld
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      els.searchClear.classList.toggle("visible", state.searchQuery.length > 0);

      // Als zoekterm specifiek één sub-oefening raakt, selecteer die alvast handig
      const q = state.searchQuery.trim().toLowerCase();
      if (q.length >= 3) {
        games.forEach((game) => {
          if (game.modules && game.modules.length > 1) {
            const matchedSub = game.modules
              .slice(1)
              .find((m) => m.label.toLowerCase().includes(q));
            if (matchedSub) {
              state.selectedModules[game.id] = matchedSub.id;
            }
          }
        });
      }

      renderGamesGrid();
    });

    els.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      els.searchInput.focus();
      renderGamesGrid();
    });

    // Kliks en wijzigingen op game-tegels
    els.gamesGrid.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const gameId = actionEl.dataset.gameId;
      if (!gameId) return;

      if (action === "play") {
        openPlayerModal(gameId);
      } else if (action === "copy-link") {
        handleCopyLink(gameId, actionEl);
      } else if (action === "copy-embed") {
        handleCopyEmbed(gameId, actionEl);
      } else if (action === "open-guide") {
        openGuideModal(gameId);
      }
    });

    els.gamesGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const mediaEl = e.target.closest(".tile-media[data-action='play']");
      if (!mediaEl) return;
      e.preventDefault();
      openPlayerModal(mediaEl.dataset.gameId);
    });

    els.gamesGrid.addEventListener("change", (e) => {
      const selectEl = e.target.closest("[data-action='select-module']");
      if (!selectEl) return;
      const gameId = selectEl.dataset.gameId;
      state.selectedModules[gameId] = selectEl.value;
    });

    // Live Speler Modal events
    els.playerIframe.addEventListener("load", () => {
      if (state.playerGameId) {
        els.playerLoader.classList.add("hidden");
      }
    });

    els.playerModuleSelect.addEventListener("change", () => {
      if (!state.playerGameId) return;
      state.selectedModules[state.playerGameId] = els.playerModuleSelect.value;
      syncTileSelect(state.playerGameId);
      updatePlayerView();
    });

    els.playerCopyLinkBtn.addEventListener("click", () => {
      if (state.playerGameId) {
        handleCopyLink(state.playerGameId, els.playerCopyLinkBtn);
      }
    });

    els.playerCopyEmbedBtn.addEventListener("click", () => {
      if (state.playerGameId) {
        handleCopyEmbed(state.playerGameId, els.playerCopyEmbedBtn);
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
      syncTileSelect(state.guideGameId);
      updateGuideModalGameSection();
    });

    els.guideCopyLinkBtn.addEventListener("click", () => {
      if (state.guideGameId) {
        handleCopyLink(state.guideGameId, els.guideCopyLinkBtn);
      }
    });

    els.guideCopyEmbedBtn.addEventListener("click", () => {
      if (state.guideGameId) {
        handleCopyEmbed(state.guideGameId, els.guideCopyEmbedBtn);
      }
    });

    els.guideCloseBtn.addEventListener("click", closeGuideModal);
    els.guideBackdrop.addEventListener("click", (e) => {
      if (e.target === els.guideBackdrop) closeGuideModal();
    });

    // Toast 'Hoe plak ik in Canvas?' knop
    if (els.toastHelpBtn) {
      els.toastHelpBtn.addEventListener("click", () => {
        const gid = els.toastHelpBtn.dataset.gameId || null;
        els.toast.classList.remove("visible");
        openGuideModal(gid);
      });
    }

    // Escape sluit bovenste modal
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

  // Start
  updateHeroStats();
  renderCategoryTabs();
  renderGamesGrid();
  bindEvents();
})();
