/* ==========================================================================
   GRIT Project Page — Synchronized Showcase & Comparison Players
   ========================================================================== */

(() => {
  const DATA = window.GRIT_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ------------------------------------------------------------------------
     Synchronized Multi-Video Controller
     Uses GRIT output as timing master so longer driving clips loop in lockstep.
     ------------------------------------------------------------------------ */
  class SyncGroup {
    constructor({ playBtn, scrubber, timeOut }) {
      this.playBtn = playBtn;
      this.scrubber = scrubber;
      this.timeOut = timeOut;
      this.videos = [];
      this.master = null;
      this.rate = 1;
      this.playing = true;
      this.dragging = false;
      this.raf = null;

      if (this.playBtn) {
        this.playBtn.addEventListener("click", () => this.toggle());
      }
      if (this.scrubber) {
        this.scrubber.addEventListener("pointerdown", () => { this.dragging = true; });
        this.scrubber.addEventListener("input", () => {
          const d = this._dur();
          if (!d) return;
          const t = (Number(this.scrubber.value) / 1000) * d;
          this.seek(t);
          this._paint(t, d);
        });
        const endDrag = () => { this.dragging = false; };
        this.scrubber.addEventListener("pointerup", endDrag);
        this.scrubber.addEventListener("change", endDrag);
      }
    }

    setVideos(list, masterIdx = 0) {
      this.stop();
      this.videos = list.filter(Boolean);
      this.master = this.videos[masterIdx] || this.videos[0] || null;
      this.playing = true;
      this.videos.forEach((v) => {
        v.muted = true;
        v.playsInline = true;
        v.loop = false;
        v.playbackRate = this.rate;
        v.onclick = () => this.toggle();
      });
      this._syncBtn();
      this.play();
      this.start();
    }

    setRate(r) {
      this.rate = r;
      this.videos.forEach((v) => { v.playbackRate = r; });
    }

    _dur() {
      return this.master && isFinite(this.master.duration) && this.master.duration > 0
        ? this.master.duration
        : 0;
    }

    seek(t) {
      this.videos.forEach((v) => {
        if (v.readyState >= 1) {
          const clamped = isFinite(v.duration) ? Math.min(t, Math.max(0, v.duration - 0.02)) : t;
          try { v.currentTime = clamped; } catch (_) {}
        }
      });
    }

    play() {
      this.playing = true;
      this._syncBtn();
      this.videos.forEach((v) => {
        v.playbackRate = this.rate;
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      });
    }

    pause() {
      this.playing = false;
      this._syncBtn();
      this.videos.forEach((v) => v.pause());
    }

    toggle() { this.playing ? this.pause() : this.play(); }

    _syncBtn() {
      if (this.playBtn) this.playBtn.classList.toggle("is-paused", !this.playing);
    }

    _paint(t, d) {
      const pct = d > 0 ? Math.min(100, (t / d) * 100) : 0;
      if (this.scrubber) {
        if (!this.dragging) this.scrubber.value = String(Math.round(pct * 10));
        this.scrubber.style.setProperty("--p", `${pct.toFixed(2)}%`);
      }
      if (this.timeOut) this.timeOut.textContent = `${t.toFixed(1)}s / ${d.toFixed(1)}s`;
    }

    start() {
      this.stop();
      const loop = () => {
        if (this.master && this.videos.length) {
          const d = this._dur();
          if (d > 0) {
            const cur = this.master.currentTime;
            if (this.playing && !this.dragging) {
              if (this.master.ended || cur >= d - 0.04) {
                this.seek(0);
                this.play();
              } else {
                for (const v of this.videos) {
                  if (v === this.master || v.readyState < 2) continue;
                  const target = isFinite(v.duration) ? Math.min(cur, Math.max(0, v.duration - 0.03)) : cur;
                  if (Math.abs(v.currentTime - target) > 0.14) {
                    try { v.currentTime = target; } catch (_) {}
                  }
                  if (v.paused) {
                    const p = v.play();
                    if (p && p.catch) p.catch(() => {});
                  }
                }
              }
            }
            if (!this.dragging) this._paint(cur, d);
          }
        }
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }

    stop() {
      if (this.raf) { cancelAnimationFrame(this.raf); this.raf = null; }
    }
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCap = $("#lbCap");

  function openLightbox(src, cap = "") {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lbImg.classList.remove("zoomed");
    lbCap.textContent = cap;
    $$("[data-lb]").forEach((b) => b.classList.toggle("active", b.dataset.lb === "fit"));
    lb.showModal();
  }

  if (lb) {
    $("#lbClose").addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lbImg.addEventListener("click", () => {
      const z = lbImg.classList.toggle("zoomed");
      $$("[data-lb]").forEach((b) => b.classList.toggle("active", b.dataset.lb === (z ? "full" : "fit")));
    });
    $$("[data-lb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const full = btn.dataset.lb === "full";
        lbImg.classList.toggle("zoomed", full);
        $$("[data-lb]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
  }

  $$("[data-zoom-src]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.zoomSrc, btn.dataset.zoomCap || ""));
  });

  /* ------------------------------------------------------------------------
     Standalone Showcase (8 Curated Cases — Focus + All 8)
     ------------------------------------------------------------------------ */
  const scTitle = $("#scTitle");
  const scCount = $("#scCount");
  const scRefImg = $("#scRefImg");
  const scDriving = $("#scDriving");
  const scOurs = $("#scOurs");
  const scNote = $("#scNote");
  const scThumbs = $("#scThumbs");
  const scFocusWrap = $("#scFocusWrap");
  const scAllWrap = $("#scAllWrap");
  const scViewFocus = $("#scViewFocus");
  const scViewAll = $("#scViewAll");

  const scPlayer = new SyncGroup({
    playBtn: $("#scPlay"),
    scrubber: $("#scScrubber"),
    timeOut: $("#scTime")
  });

  let scIdx = 0;
  let scRate = 1;
  let scAllBuilt = false;
  const scAllGroups = [];

  function renderShowcaseThumbs() {
    scThumbs.innerHTML = "";
    DATA.showcaseCases.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.setAttribute("aria-current", String(i === scIdx));
      btn.innerHTML = `
        <img src="${item.ref}" alt="${item.short}" loading="eager">
        <span class="thumb-meta">
          <span class="thumb-idx">${pad2(i + 1)}</span>
          <span class="thumb-title">${item.short}</span>
        </span>
      `;
      btn.addEventListener("click", () => selectShowcase(i, true));
      scThumbs.appendChild(btn);
    });
  }

  function selectShowcase(idx, updateUrl = false) {
    const list = DATA.showcaseCases;
    scIdx = (idx + list.length) % list.length;
    const item = list[scIdx];

    scTitle.textContent = item.title;
    scCount.textContent = `${pad2(scIdx + 1)} / ${pad2(list.length)}`;
    scNote.textContent = item.note;

    scRefImg.src = item.ref;
    scRefImg.alt = `${item.title} reference`;
    scRefImg.onclick = () => openLightbox(item.ref, `Reference Image — ${item.title}`);

    $$(".tile-media", scFocusWrap).forEach((el) => {
      el.classList.toggle("is-portrait", Boolean(item.portrait));
    });

    scDriving.src = item.driving;
    scOurs.src = item.ours;
    scDriving.load();
    scOurs.load();
    scPlayer.setVideos([scDriving, scOurs], 1);

    $$(".thumb-btn", scThumbs).forEach((el, i) => {
      el.setAttribute("aria-current", String(i === scIdx));
    });

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("scene", item.slug);
      window.history.replaceState({}, "", url);
    }
  }

  function buildAllShowcase() {
    if (scAllBuilt) return;
    scAllBuilt = true;
    scAllWrap.innerHTML = "";

    DATA.showcaseCases.forEach((item, i) => {
      const card = document.createElement("div");
      card.className = "stage-card";
      card.innerHTML = `
        <div class="stage-top">
          <h3>${item.title}</h3>
          <span class="stage-idx">${pad2(i + 1)} / ${pad2(DATA.showcaseCases.length)}</span>
        </div>
        <div class="video-grid cols-3">
          <div class="tile">
            <div class="tile-media${item.portrait ? " is-portrait" : ""}"><img src="${item.ref}" alt="${item.title} reference" loading="lazy"></div>
            <div class="tile-foot"><span>Reference Image</span><span class="tile-cond">Target Identity</span></div>
          </div>
          <div class="tile">
            <div class="tile-media${item.portrait ? " is-portrait" : ""}"><video src="${item.driving}" muted playsinline preload="metadata"></video></div>
            <div class="tile-foot"><span>Driving Video</span><span class="tile-cond">Raw RGB</span></div>
          </div>
          <div class="tile is-ours">
            <div class="tile-media${item.portrait ? " is-portrait" : ""}"><video src="${item.ours}" muted playsinline preload="metadata"></video></div>
            <div class="tile-foot"><span>GRIT (Ours)</span><span class="tile-cond">Generated</span></div>
          </div>
        </div>
        <p class="stage-note">${item.note}</p>
      `;
      $("img", card).addEventListener("click", () => openLightbox(item.ref, `Reference Image — ${item.title}`));
      const vids = $$("video", card);
      const grp = new SyncGroup({});
      grp.setRate(scRate);
      grp.setVideos(vids, 1);
      scAllGroups.push(grp);
      scAllWrap.appendChild(card);
    });
  }

  $("#scPrev").addEventListener("click", () => selectShowcase(scIdx - 1, true));
  $("#scNext").addEventListener("click", () => selectShowcase(scIdx + 1, true));

  $$("[data-sc-rate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      scRate = Number(btn.dataset.scRate);
      scPlayer.setRate(scRate);
      scAllGroups.forEach((g) => g.setRate(scRate));
      $$("[data-sc-rate]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  scViewFocus.addEventListener("click", () => {
    scFocusWrap.hidden = false;
    scAllWrap.hidden = true;
    scViewFocus.classList.add("active");
    scViewAll.classList.remove("active");
    scAllGroups.forEach((g) => g.pause());
    scPlayer.play();
  });

  scViewAll.addEventListener("click", () => {
    buildAllShowcase();
    scFocusWrap.hidden = true;
    scAllWrap.hidden = false;
    scViewFocus.classList.remove("active");
    scViewAll.classList.add("active");
    scPlayer.pause();
    scAllGroups.forEach((g) => g.play());
  });

  const qScene = new URLSearchParams(window.location.search).get("scene");
  const scHit = DATA.showcaseCases.findIndex((s) => s.slug === qScene);
  scIdx = scHit >= 0 ? scHit : 0;
  renderShowcaseThumbs();
  selectShowcase(scIdx, false);

  /* ------------------------------------------------------------------------
     Side-by-Side Comparisons (12 SOTA Cases)
     ------------------------------------------------------------------------ */
  const caseChips = $("#caseChips");
  const videoGrid = $("#videoGrid");
  const stageTitle = $("#stageTitle");
  const stageCount = $("#stageCount");
  const stageNote = $("#stageNote");

  const compPlayer = new SyncGroup({
    playBtn: $("#playToggle"),
    scrubber: $("#scrubber"),
    timeOut: $("#timeOut")
  });

  let caseIdx = 0;

  function renderChips() {
    caseChips.innerHTML = "";
    DATA.comparisonCases.forEach((c, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "chip";
      btn.setAttribute("aria-selected", String(i === caseIdx));
      btn.textContent = c.short;
      btn.addEventListener("click", () => selectCase(i, true));
      caseChips.appendChild(btn);
    });
  }

  function selectCase(idx, updateUrl = false) {
    const cases = DATA.comparisonCases;
    caseIdx = (idx + cases.length) % cases.length;
    const item = cases[caseIdx];

    videoGrid.innerHTML = "";

    const refTile = document.createElement("div");
    refTile.className = "tile";
    refTile.innerHTML = `
      <div class="tile-media"><img src="${item.ref}" alt="${item.title} reference"></div>
      <div class="tile-foot"><span>Reference Image</span><span class="tile-cond">Input</span></div>
    `;
    $("img", refTile).addEventListener("click", () => openLightbox(item.ref, `Reference Image — ${item.title}`));
    videoGrid.appendChild(refTile);

    const vids = [];

    const drvTile = document.createElement("div");
    drvTile.className = "tile";
    drvTile.innerHTML = `
      <div class="tile-media"><video src="${item.driving}" muted playsinline preload="auto"></video></div>
      <div class="tile-foot"><span>Driving Video</span><span class="tile-cond">Raw RGB</span></div>
    `;
    vids.push($("video", drvTile));
    videoGrid.appendChild(drvTile);

    let masterIdx = 1;
    DATA.sotaMethods.forEach((m) => {
      const tile = document.createElement("div");
      tile.className = `tile${m.isOurs ? " is-ours" : ""}`;
      tile.innerHTML = `
        <div class="tile-media"><video src="${item.videos[m.key]}" muted playsinline preload="auto"></video></div>
        <div class="tile-foot"><span>${m.label}</span><span class="tile-cond">${m.cond}</span></div>
      `;
      const v = $("video", tile);
      if (m.isOurs) masterIdx = vids.length;
      vids.push(v);
      videoGrid.appendChild(tile);
    });

    compPlayer.setVideos(vids, masterIdx);

    stageTitle.textContent = item.title;
    stageCount.textContent = `${pad2(caseIdx + 1)} / ${pad2(cases.length)}`;
    stageNote.textContent = item.note;

    $$(".chip", caseChips).forEach((el, i) => {
      el.setAttribute("aria-selected", String(i === caseIdx));
    });

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("case", item.slug);
      window.history.replaceState({}, "", url);
    }
  }

  $("#prevCase").addEventListener("click", () => selectCase(caseIdx - 1, true));
  $("#nextCase").addEventListener("click", () => selectCase(caseIdx + 1, true));

  $$("[data-comp-rate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = Number(btn.dataset.compRate);
      compPlayer.setRate(r);
      $$("[data-comp-rate]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  const qCase = new URLSearchParams(window.location.search).get("case");
  const cHit = DATA.comparisonCases.findIndex((c) => c.slug === qCase);
  caseIdx = cHit >= 0 ? cHit : 0;
  renderChips();
  selectCase(caseIdx, false);

  /* ------------------------------------------------------------------------
     Orbital Dataset Hub (Big Central Donut + Compact Orbiting Video Pairs)
     ------------------------------------------------------------------------ */
  const datasetHub = $("#datasetHub");
  const dsPlayAllBtn = $("#dsPlayAll");
  const dsGroups = { real: [], synthetic: [], ue: [] };
  const dsPage = { real: 0, synthetic: 0, ue: 0 };
  const dsGrids = {
    real: $("#dsGridReal"),
    synthetic: $("#dsGridSynthetic"),
    ue: $("#dsGridUe")
  };
  const dsPageLabels = {
    real: $("#dsPageReal"),
    synthetic: $("#dsPageSynthetic"),
    ue: $("#dsPageUe")
  };
  let dsUserPaused = false;
  let dsInView = false;

  function renderCluster(src) {
    if (!DATA.datasetShowcase || !dsGrids[src]) return;
    // Stop old SyncGroups for this cluster
    dsGroups[src].forEach((g) => g.stop());
    dsGroups[src] = [];

    const pairs = DATA.datasetShowcase[src].pairs;
    const perPage = 2;
    const totalPages = Math.ceil(pairs.length / perPage);
    dsPage[src] = (dsPage[src] + totalPages) % totalPages;
    const start = dsPage[src] * perPage;
    const slice = pairs.slice(start, start + perPage);

    const grid = dsGrids[src];
    grid.innerHTML = "";
    slice.forEach((p, idx) => {
      const card = document.createElement("div");
      card.className = "pair-card";
      card.innerHTML = `
        <div class="pair-videos">
          <div class="pair-cell">
            <span class="pair-badge">A</span>
            <video src="${p.a}" muted playsinline preload="auto"></video>
          </div>
          <div class="pair-cell">
            <span class="pair-badge">B</span>
            <video src="${p.b}" muted playsinline preload="auto"></video>
          </div>
        </div>
        <div class="pair-foot">
          <span>${p.short}</span>
          <span>#${start + idx + 1}</span>
        </div>
      `;
      const vids = $$("video", card);
      const grp = new SyncGroup({});
      grp.setVideos(vids, 0);
      if (dsUserPaused || !dsInView) grp.pause();
      dsGroups[src].push(grp);
      grid.appendChild(card);
    });

    if (dsPageLabels[src]) {
      dsPageLabels[src].textContent = `${start + 1}–${start + slice.length} / ${pairs.length}`;
    }
  }

  function setAllDsPlaying(play) {
    Object.values(dsGroups).flat().forEach((g) => (play ? g.play() : g.pause()));
  }

  if (datasetHub && DATA.datasetShowcase) {
    ["real", "synthetic", "ue"].forEach(renderCluster);

    $$("[data-cluster-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.clusterNav;
        dsPage[src] += Number(btn.dataset.dir);
        renderCluster(src);
      });
    });

    // Hovering a donut slice or legend item highlights its orbiting cluster
    const setHubFocus = (src) => {
      datasetHub.classList.toggle("has-focus", Boolean(src));
      $$(".ds-cluster", datasetHub).forEach((el) => {
        el.classList.toggle("is-focused", el.dataset.cluster === src);
      });
      $$("[data-hover-cluster]", datasetHub).forEach((el) => {
        el.classList.toggle("active", el.dataset.hoverCluster === src);
      });
    };
    $$("[data-hover-cluster]", datasetHub).forEach((el) => {
      el.addEventListener("mouseenter", () => setHubFocus(el.dataset.hoverCluster));
      el.addEventListener("mouseleave", () => setHubFocus(null));
      el.addEventListener("click", () => {
        const src = el.dataset.hoverCluster;
        dsPage[src] += 1;
        renderCluster(src);
      });
    });

    if (dsPlayAllBtn) {
      dsPlayAllBtn.addEventListener("click", () => {
        dsUserPaused = !dsUserPaused;
        dsPlayAllBtn.textContent = dsUserPaused ? "Play Previews" : "Pause Previews";
        setAllDsPlaying(!dsUserPaused);
      });
    }
  }

  // Auto-pause off-screen players to keep scrolling buttery smooth
  if ("IntersectionObserver" in window) {
    const observePlay = (el, onVis, onHide) => {
      if (!el) return;
      new IntersectionObserver(
        (entries) => entries.forEach((e) => (e.isIntersecting ? onVis() : onHide())),
        { threshold: 0.05 }
      ).observe(el);
    };
    observePlay(
      $("#showcase"),
      () => { if (!scFocusWrap.hidden) scPlayer.play(); },
      () => { if (!scFocusWrap.hidden) scPlayer.pause(); }
    );
    observePlay($("#comparisons"), () => compPlayer.play(), () => compPlayer.pause());
    observePlay(
      datasetHub,
      () => { dsInView = true; if (!dsUserPaused) setAllDsPlaying(true); },
      () => { dsInView = false; setAllDsPlaying(false); }
    );
  }

  /* ------------------------------------------------------------------------
     Quantitative Tables
     ------------------------------------------------------------------------ */
  const tableTabs = $("#tableTabs");
  const benchHead = $("#benchHead");
  const benchBody = $("#benchBody");
  const benchCaption = $("#benchCaption");
  const keys = Object.keys(DATA.benchmarks);

  function renderTable(key) {
    const t = DATA.benchmarks[key];
    benchHead.innerHTML = `<tr>${t.columns.map((c) => `<th>${c}</th>`).join("")}</tr>`;
    benchBody.innerHTML = t.rows
      .map((r) => `<tr class="${r.ours ? "ours" : ""}">${r.cells.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("");
    benchCaption.textContent = t.caption;
    $$("button", tableTabs).forEach((b) => {
      const on = b.dataset.key === key;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
  }

  keys.forEach((k) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.dataset.key = k;
    btn.textContent = DATA.benchmarks[k].label;
    btn.addEventListener("click", () => renderTable(k));
    tableTabs.appendChild(btn);
  });
  renderTable(keys[0]);

  /* ------------------------------------------------------------------------
     BibTeX Copy & Active Nav Highlight
     ------------------------------------------------------------------------ */
  const copyBib = $("#copyBib");
  if (copyBib) {
    copyBib.addEventListener("click", async () => {
      const text = $("#bibCode").textContent;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      copyBib.textContent = "Copied ✓";
      setTimeout(() => { copyBib.textContent = "Copy"; }, 1600);
    });
  }

  const navSecs = ["showcase", "abstract", "comparisons", "method", "dataset", "experiments", "bibtex"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function syncNav() {
    const y = window.scrollY + 130;
    let cur = "";
    for (const s of navSecs) if (s.offsetTop <= y) cur = s.id;
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === cur));
  }
  window.addEventListener("scroll", syncNav, { passive: true });
  syncNav();
})();
