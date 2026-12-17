/* Lab section: canvas + grid on desktop, swipe filmstrip on phones.
   Content comes from data/playground.js. You shouldn't need to edit this file. */
(function () {
  const ITEMS = window.PLAYGROUND || [];
  const main = document.querySelector(".pg-main");
  if (!main || !ITEMS.length) return;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const phoneMQ = matchMedia("(max-width: 760px)");
  const SURFACE_W = 3000, SURFACE_H = 2200;
  let view = "canvas"; // desktop: "canvas" | "grid"; phones always use "rail"
  let z = 100;
  const CLICK_SLOP = 9; // px a click may wobble and still count as a click

  /* deterministic scatter so the canvas looks the same on every visit */
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cols = Math.ceil(Math.sqrt(ITEMS.length * 1.6));
  const cellW = 420, cellH = 470;
  const rowsN = Math.ceil(ITEMS.length / cols);
  const startX = (SURFACE_W - cols * cellW) / 2, startY = (SURFACE_H - rowsN * cellH) / 2;
  ITEMS.forEach((it, i) => {
    it.w = it.w || 260;
    const cx = startX + (i % cols) * cellW, cy = startY + Math.floor(i / cols) * cellH;
    if (it.x == null) it.x = Math.round(cx + rand() * Math.max(10, cellW - it.w - 30) + (Math.floor(i / cols) % 2) * 40);
    if (it.y == null) it.y = Math.round(cy + rand() * 90);
    it.r = ((rand() - 0.5) * 3).toFixed(2);
  });

  // tiles show the small copy (…/thumbs/name.webp); the lightbox shows the full file
  const small = (src) => src.replace(/([^/]+)\.(webp|jpe?g|png)$/i, "thumbs/$1.webp");
  const back = (src) => `onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${esc(src)}'}"`;
  function frameHTML(it, inLightbox) {
    if (it.type === "note") return `<span class="note">${esc(it.text || it.title)}</span>`;
    const ratio = esc(it.ratio || "4/5");
    if (!it.src) return `<span class="ph" style="aspect-ratio:${ratio}"></span>`;
    if (it.type === "live") return `<iframe src="${esc(it.src)}" title="${esc(it.title)}" loading="lazy" style="aspect-ratio:${ratio}"${inLightbox ? "" : ' tabindex="-1"'}></iframe>`;
    if (it.type === "video") {
      const poster = it.poster || it.src.replace(/\.(mp4|webm|mov)$/i, ".poster.webp");
      // tiles: poster only, the file loads on first hover; lightbox: plays with controls
      return inLightbox
        ? `<video src="${esc(it.src)}" poster="${esc(poster)}" autoplay muted loop playsinline controls style="aspect-ratio:${ratio}"></video>`
        : `<video data-src="${esc(it.src)}" poster="${esc(poster)}" muted loop playsinline preload="none" style="aspect-ratio:${ratio}"></video>`;
    }
    return inLightbox
      ? `<img src="${esc(it.src)}" alt="${esc(it.title)}" decoding="async" draggable="false" style="aspect-ratio:${ratio}">`
      : `<img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy" decoding="async" draggable="false" style="aspect-ratio:${ratio}">`;
  }

  function itemHTML(it, i, mode) {
    const badge = it.type === "live" ? `<span class="live-badge caption">● Live</span>` : "";
    const pos = mode === "canvas" ? `left:${it.x}px;top:${it.y}px;width:${it.w}px;z-index:${i + 1};rotate:${it.r}deg;` : "";
    const ratio = it.type === "note" ? "" : `--ar:${esc(it.ratio || "4/5")};`;
    return `<figure class="pg-item${it.type === "note" ? " is-note" : ""}" data-i="${i}" style="${pos}${ratio}" tabindex="0" role="button" aria-label="Open ${esc(it.title)}">` +
      `<span class="frame">${badge}${frameHTML(it)}<span class="grip"></span></span>` +
      `<figcaption class="caption"><span>${esc(it.title)}</span><span class="d">${esc(it.date || "")}</span></figcaption></figure>`;
  }

  /* ---------- render ---------- */
  function render() {
    const phone = phoneMQ.matches;
    const mode = phone ? "rail" : view;
    document.querySelectorAll(".pg-bar [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    const hint = $(".pg-hint");
    if (hint) hint.textContent = mode === "canvas" ? "— drag to move around, click to open" : mode === "grid" ? "— click to open" : "";
    const sample = window.PLAYGROUND_IS_SAMPLE ? `<p class="pg-sample caption">Sample items — replace them in data/playground.js</p>` : "";
    const items = ITEMS.map((it, i) => itemHTML(it, i, mode)).join("");

    if (mode === "canvas") {
      main.innerHTML = `<div class="pg-canvas"><div class="pg-sizer"><div class="pg-surface" style="width:${SURFACE_W}px;height:${SURFACE_H}px">${items}</div></div></div>` +
        `<div class="pg-zoom caption"><button type="button" data-z="-1" aria-label="Zoom out">−</button><button type="button" data-z="0" aria-label="Fit all">Fit</button><button type="button" data-z="1" aria-label="Zoom in">+</button></div>`;
      const cv = $(".pg-canvas", main);
      bindCanvas(cv);
      fitFold(cv);
      fitAll(cv, 1.8);
      // keep the Lab + footer in one screen when the window changes size
      if (!window.__labFold) { window.__labFold = 1; addEventListener("resize", () => { const c = $(".pg-canvas", main); if (c) fitFold(c); }); }
      // open on the top of the list (most-liked videos come first in data/playground.js)
      const top = [...cv.querySelectorAll(".pg-item")].filter((el) => +el.dataset.i < 4);
      if (top.length) {
        let x0 = Infinity, y0 = Infinity, x1 = 0, y1 = 0;
        top.forEach((el) => { const it = ITEMS[+el.dataset.i]; x0 = Math.min(x0, it.x); y0 = Math.min(y0, it.y); x1 = Math.max(x1, it.x + el.offsetWidth); y1 = Math.max(y1, it.y + el.offsetHeight); });
        cv.scrollLeft = ((x0 + x1) / 2) * zoom - cv.clientWidth / 2;
        cv.scrollTop = ((y0 + y1) / 2) * zoom - cv.clientHeight / 2;
      }
      main.querySelectorAll(".pg-zoom button").forEach((b) => b.addEventListener("click", () => {
        const d = +b.dataset.z;
        if (!d) return fitAll(cv);
        zoomTo(cv, zoom * (d > 0 ? 1.25 : 0.8), cv.clientWidth / 2, cv.clientHeight / 2);
      }));
    } else if (mode === "grid") {
      main.innerHTML = sample + `<div class="pg-grid">${items}</div>`;
      bindClicks();
    } else {
      main.innerHTML = `<div class="pg-rail" tabindex="0" aria-label="Lab items, swipe sideways">${items}</div>` +
        `<div class="pg-rail-foot caption"><span class="pg-count">1 / ${ITEMS.length}</span><span>Swipe →</span></div>` + sample;
      bindClicks();
      bindRail($(".pg-rail", main));
    }
    bindVideos();
    main.querySelectorAll(".pg-item").forEach((el) => el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(+el.dataset.i); }
    }));
  }

  function bindVideos() {
    main.querySelectorAll(".pg-item video[data-src]").forEach((v) => {
      const item = v.closest(".pg-item");
      const play = () => { if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute("data-src"); } v.play().catch(() => {}); };
      item.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") play(); });
      item.addEventListener("pointerdown", () => { if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute("data-src"); v.preload = "auto"; } });
      item.addEventListener("pointerleave", () => v.pause());
      if (phoneMQ.matches && "IntersectionObserver" in window) {
        new IntersectionObserver(([en]) => (en.isIntersecting ? play() : v.pause()), { threshold: 0.6 }).observe(v);
      }
    });
  }

  function bindClicks() {
    main.querySelectorAll(".pg-item").forEach((el) => el.addEventListener("click", () => openLB(+el.dataset.i)));
  }

  /* phones: counter follows the swipe */
  function bindRail(rail) {
    const count = $(".pg-count", main);
    const update = () => {
      const kids = [...rail.children];
      const edge = rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).paddingLeft || 0);
      let k = 0, best = Infinity;
      kids.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - edge); if (d < best) { best = d; k = i; } });
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) k = kids.length - 1;
      count.textContent = `${k + 1} / ${kids.length}`;
    };
    rail.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  }

  /* zoom: the surface is scaled; the point under the cursor stays put */
  let zoom = 1;
  function applyZoom(cv) {
    $(".pg-surface", cv).style.transform = `scale(${zoom})`;
    const s = $(".pg-sizer", cv);
    s.style.width = SURFACE_W * zoom + "px"; s.style.height = SURFACE_H * zoom + "px";
  }
  function zoomTo(cv, z, cx, cy) {
    z = Math.max(0.3, Math.min(1.4, z));
    const wx = (cv.scrollLeft + cx) / zoom, wy = (cv.scrollTop + cy) / zoom;
    zoom = z; applyZoom(cv);
    cv.scrollLeft = wx * zoom - cx; cv.scrollTop = wy * zoom - cy;
  }
  // start zoomed out so the whole collection is in view
  // closer = how much nearer than "everything fits" the Lab opens (the Fit button still shows all)
  function fitAll(cv, closer = 1) {
    const els = [...cv.querySelectorAll(".pg-item")];
    let x0 = Infinity, y0 = Infinity, x1 = 0, y1 = 0;
    els.forEach((el) => { const it = ITEMS[+el.dataset.i]; x0 = Math.min(x0, it.x); y0 = Math.min(y0, it.y); x1 = Math.max(x1, it.x + el.offsetWidth); y1 = Math.max(y1, it.y + el.offsetHeight); });
    const pad = 60;
    zoom = Math.max(0.3, Math.min(1, Math.min(cv.clientWidth / (x1 - x0 + pad * 2), cv.clientHeight / (y1 - y0 + pad * 2)) * closer));
    applyZoom(cv);
    cv.scrollLeft = (x0 + (x1 - x0) / 2) * zoom - cv.clientWidth / 2;
    cv.scrollTop = (y0 + (y1 - y0) / 2) * zoom - cv.clientHeight / 2;
  }

  /* desktop: the canvas takes whatever height is left so the Lab bar, the canvas, the tile band and
     the footer fill exactly one screen under the header (one "fold", the last snap stop) */
  const foldMQ = window.matchMedia("(min-width: 761px) and (min-height: 560px)");
  function fitFold(cv) {
    if (!foldMQ.matches) { cv.style.height = ""; return; }
    const head = ($(".site-header") || { offsetHeight: 0 }).offsetHeight;
    const lab = cv.closest(".playground") || cv.parentElement;
    const r = cv.getBoundingClientRect();
    const above = r.top - lab.getBoundingClientRect().top;                         // the Lab bar
    const below = document.documentElement.scrollHeight - (r.bottom + scrollY);    // gap, tile band, footer
    cv.style.height = Math.max(300, innerHeight - head - above - below) + "px";
  }

  /* desktop canvas: pan the background, drag items, one click opens */
  function bindCanvas(cv) {
    cv.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.metaKey) {                    // pinch or ⌘/Ctrl + scroll zooms
        e.preventDefault();
        const rc = cv.getBoundingClientRect();
        zoomTo(cv, zoom * Math.exp(-e.deltaY * 0.01), e.clientX - rc.left, e.clientY - rc.top);
        return;
      }
      // plain scroll / trackpad swipe pans the canvas (Shift + wheel goes sideways).
      // At an edge the scroll is left alone, so the page carries on and you never get stuck in the Lab.
      const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? cv.clientHeight : 1;
      let dx = e.deltaX * k, dy = e.deltaY * k;
      if (e.shiftKey && !dx) { dx = dy; dy = 0; }
      const l0 = cv.scrollLeft, t0 = cv.scrollTop;
      cv.scrollLeft = l0 + dx; cv.scrollTop = t0 + dy;
      // sideways swipes never reach the browser: on a Mac a sideways swipe past the edge means "Back".
      // Up/down at an edge is left alone, so the page keeps scrolling.
      if (cv.scrollLeft !== l0 || cv.scrollTop !== t0 || Math.abs(dx) > Math.abs(dy)) e.preventDefault();
    }, { passive: false });
    cv.addEventListener("dblclick", (e) => e.preventDefault());
    let mode = null, sx = 0, sy = 0, ox = 0, oy = 0, moved = 0, el = null;
    cv.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      el = e.target.closest(".pg-item");
      sx = e.clientX; sy = e.clientY; moved = 0;
      // items stay where they are: dragging anywhere (items included) moves the view; a click on an item opens it
      mode = "pan"; ox = cv.scrollLeft; oy = cv.scrollTop;
      cv.classList.add("panning");
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!mode) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      moved = Math.max(moved, Math.hypot(dx, dy));
      cv.scrollLeft = ox - dx; cv.scrollTop = oy - dy;
    });
    const end = () => {
      if (el && moved <= CLICK_SLOP) openLB(+el.dataset.i);
      mode = null; el = null; cv.classList.remove("panning");
    };
    cv.addEventListener("pointerup", end);
    cv.addEventListener("pointercancel", end);
  }

  document.querySelectorAll(".pg-bar [data-view]").forEach((b) => b.addEventListener("click", () => { view = b.dataset.view; render(); }));
  phoneMQ.addEventListener("change", render);

  /* ---------- lightbox ---------- */
  const lb = $(".lb");
  let cur = -1, lastFocus = null;
  function openLB(i) {
    if (!lb) return;
    cur = i;
    if (lb.hidden) lastFocus = document.activeElement;
    const it = ITEMS[i];
    $(".lb-media", lb).innerHTML = frameHTML(it, true);
    // videos start straight away (muted, so the browser allows it); the tile's poster shows until the first frame
    const lv = $(".lb-media video", lb);
    if (lv) { lv.muted = true; lv.preload = "auto"; lv.play().catch(() => {}); }
    // full screen: the date only (the name is kept for screen readers)
    lb.setAttribute("aria-label", it.title || "Lab item");
    $(".lb-side", lb).innerHTML = it.date ? `<div class="caption"><span class="k">Date</span>${esc(it.date)}</div>` : "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $('[data-lb="close"]', lb).focus({ preventScroll: true });
  }
  function closeLB() {
    lb.hidden = true; $(".lb-media", lb).innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  const step = (d) => openLB((cur + d + ITEMS.length) % ITEMS.length);
  if (lb) {
    lb.addEventListener("click", (e) => {
      const a = e.target.closest("[data-lb]");
      if (a) { a.dataset.lb === "close" ? closeLB() : step(a.dataset.lb === "next" ? 1 : -1); return; }
      if (e.target === lb || e.target.classList.contains("lb-media")) closeLB();
    });
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
    // swipe left / right between items on touch screens
    let tx = 0, ty = 0;
    lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  render();
})();
