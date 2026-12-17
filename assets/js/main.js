/* Renders the site from data/projects.js. You shouldn't need to edit this file. */
(function () {
  const SITE = window.SITE;
  const PROJECTS = window.PROJECTS || [];
  const page = document.body.dataset.page;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const stripTags = (s) => String(s).replace(/<[^>]*>/g, "");

  /* ---------- Brand suns (data/suns.js) ---------- */
  const SUNS = window.SUNS || [];
  // main brand colours first: red, yellow, green, blue (white suns on all of them)
  const PRIMARY = ["#FF4000", "#FFDD00", "#39B537", "#3C35C3"];
  const OFFWHITE = "#F5F5F5";
  // on white, thin yellow lines are hard to see, so the line suns use a deeper golden yellow
  const LINE_COLOURS = ["#FF4000", "#F0AE00", "#39B537", "#3C35C3"];
  const inColour = (u, col) => ({ ...u, t: col, c: OFFWHITE });
  const pick = () => inColour(SUNS[Math.floor(Math.random() * SUNS.length)], PRIMARY[Math.floor(Math.random() * PRIMARY.length)]);
  // Filled tile: coloured square, solid sun, face cut in the tile colour
  function sunTile(u) {
    return `<svg viewBox="-4 -4 108 108" aria-hidden="true"><rect x="-4" y="-4" width="108" height="108" fill="${u.t}"/>` +
      `<path d="${u.b}" fill="${u.c}"/><path d="${u.f}" fill="none" stroke="${u.t}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  // The sun on its own (no square): body in the colour, face cut out in the page colour
  function sunShape(u) {
    return `<svg viewBox="-4 -4 108 108" aria-hidden="true"><path d="${u.b}" fill="${u.t}"/>` +
      `<path d="${u.f}" fill="none" stroke="var(--bg)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  // Outlined sun, for the moving titles
  function sunOutline(u, color) {
    // one stroke weight for body and face, measured in screen pixels so every sun matches
    const st = `fill="none" stroke="currentColor" stroke-width="2.6" vector-effect="non-scaling-stroke"`;
    return `<svg class="sun-line" viewBox="-4 -4 108 108" aria-hidden="true" style="color:${color}">` +
      `<path d="${u.b}" ${st} stroke-linejoin="miter" stroke-miterlimit="6"/>` +
      `<path d="${u.f}" ${st} stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  /* ---------- Header + footer ---------- */
  function renderHeader() {
    const h = $(".site-header");
    h.innerHTML =
      `<a href="index.html" class="logo">${SUNS.length ? `<span class="logo-tile">${sunTile(pick())}</span>` : ""}<span>${esc(SITE.name)}</span></a>` +
      `<nav>${SITE.nav.map((n) => {
        const ext = /^https?:/.test(n.href);
        return `<a href="${esc(n.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(n.label)}</a>`;
      }).join("")}</nav>`;
    // the logo tile loops through random suns; hovering the logo speeds it up
    const tile = $(".logo-tile", h);
    if (tile && SUNS.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let last = null, delay = 900;
      const step = () => { if (document.hidden) { timer = setTimeout(step, 2000); return; } let u; do { u = pick(); } while (last && u.t === last.t); /* never the same colour twice in a row */ last = u; tile.innerHTML = sunTile(u); timer = setTimeout(step, delay); };
      let timer = setTimeout(step, delay);
      const logo = $(".logo", h);
      logo.addEventListener("pointerenter", () => { delay = 140; clearTimeout(timer); step(); });
      logo.addEventListener("pointerleave", () => { delay = 900; });
    }
  }

  /* A rolling band of sun tiles above the footer, on every page (grab it to throw it) */
  function footerBand() {
    const f = $(".site-footer"); if (!f || !SUNS.length) return;
    const n = 40, order = SUNS.slice().sort(() => Math.random() - 0.5);
    const cols = [];
    for (let i = 0; i < n; i++) {
      const avoid = [cols[i - 1], i === n - 1 ? cols[0] : null];
      const opts = PRIMARY.filter((c) => !avoid.includes(c));
      cols.push(opts[Math.floor(Math.random() * opts.length)]);
    }
    const g = cols.map((col, i) => { const u = order[i % order.length];
      return `<g transform="translate(${i * 108 + 4} 4)"><rect x="-4" y="-4" width="108" height="108" fill="${col}"/><path d="${u.b}" fill="${OFFWHITE}"/><path d="${u.f}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`; }).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n * 108} 108">${g}</svg>`;
    const band = document.createElement("div");
    band.className = "tile-band footer-band"; band.setAttribute("aria-hidden", "true");
    band.innerHTML = `<div class="tile-band-track"></div>`;
    const track = band.firstChild;
    track.style.setProperty("--img", `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`);
    track.style.setProperty("--n", n);
    f.before(band);
    rollBand(band, track);
  }

  function renderFooter() {
    const f = $(".site-footer");
    const socials = (SITE.socials || []).map((s) => {
      const ext = /^https?:/.test(s.href);
      return `<a href="${esc(s.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(s.label)}${ext ? "&thinsp;↗" : ""}</a>`;
    }).join("");
    f.innerHTML =
      `<span class="caption left">${SITE.footer.left}</span>` +
      `<nav class="caption socials" aria-label="Social links">${socials}</nav>` +
      (SITE.footer.right ? `<span class="caption right">${SITE.footer.right}</span>` : "");
  }

  /* Titles stand still; the brand tiles move in their own band above the list.
     Set to false to go back to moving titles. */
  const STATIC_TITLES = false;

  /* ---------- Marquee ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const marquees = [];

  function makeRow(project, extraLabel) {
    const a = document.createElement("a");
    a.className = "row";
    a.href = `project.html?p=${encodeURIComponent(project.slug)}`;
    a.setAttribute("aria-label", stripTags(project.title));
    // Thumbnail behind the moving title — only shown on touch / small screens (see CSS)
    const first = (project.media || []).find((m) => m.src);
    const full = first ? fullStill(first) : "";
    const thumb = project.cover || (project.preview ? fullStill({ src: project.preview[0] }) : full);   // full-size still: cards are wide on phones
    a.innerHTML =
      (thumb ? `<div class="row-thumb" aria-hidden="true"><img alt="" loading="lazy" decoding="async" src="${thumb}"></div>` : "") +
      `<div class="marquee-track text-track"><h1 class="marquee-item">${titleHTML(project)}<span class="go" aria-hidden="true">↗</span>${STATIC_TITLES ? "" : sepHTML()}</h1></div>` +
      "";
    const img = a.querySelector(".row-thumb img");
    if (img) img.addEventListener("error", () => { a.querySelector(".row-thumb").remove(); a.classList.remove("has-thumb"); });
    if (thumb) a.classList.add("has-thumb");
    a._project = project;
    return a;
  }

  /* Small version of an image: m.thumb if given, else images/<p>/thumbs/<name>.webp
     (made by tools/make_thumbs.py). Falls back to the full image if the thumb is missing. */
  const isVideo = (s) => /\.(mp4|webm|mov)$/i.test(s || "");
  // Videos: a still "poster" image is shown first (file.mp4 → file.poster.webp, made by tools/make_videos.sh)
  function posterOf(m) { return m.poster || String(m.src || "").replace(/\.(mp4|webm|mov)$/i, ".poster.webp"); }
  function thumbSrc(m) {
    if (m.thumb) return m.thumb;
    const still = isVideo(m.src) ? posterOf(m) : m.src;
    if (!still || SITE.autoThumbs === false) return still;
    return still.replace(/([^/]+)\.(jpe?g|png|webp|gif)$/i, "thumbs/$1.webp");
  }
  const fullStill = (m) => (isVideo(m.src) ? posterOf(m) : m.src);
  const fallback = (m) => `onerror="if(this.dataset.f!=='1'){this.dataset.f='1';this.removeAttribute('srcset');this.src='${esc(fullStill(m))}'}"`;

  // Icons inside the title: [img] = icon of the 1st discipline, [img2] = 2nd …
  // (a project can also set  icons: ["type", "cursor"]  to choose them)
  const ICONS = {
    shapes:  '<circle cx="9" cy="9" r="6"/><rect x="10" y="10" width="11" height="11"/>',
    type:    '<path d="M3 20 9 4l6 16M5.5 14h7"/><path d="M15 20v-6a3 3 0 0 1 6 0v6M15 17h6"/>',
    cursor:  '<path d="M5 3l14 8-6 1.5L10 19z"/>',
    window:  '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><circle cx="6" cy="6.5" r=".6"/><circle cx="8.5" cy="6.5" r=".6"/>',
    camera:  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
    pen:     '<path d="M12 3l6 7-6 11-6-11z"/><circle cx="12" cy="12" r="1.5"/><path d="M12 3v7.5"/>',
    play:    '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    star:    '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>',
    cube:    '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    search:  '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>'
  };
  const DISCIPLINE_ICON = {
    "graphic design": "shapes", "typography": "type", "interactive": "cursor", "ui / ux": "window",
    "photography": "camera", "illustration": "pen", "animation": "play", "motion design": "play",
    "branding": "star", "model making": "cube", "research": "search"
  };
  function inlineThumb(project, n) {
    const names = project.icons || [].concat(project.category || []).map((c) => DISCIPLINE_ICON[String(c).toLowerCase()] || "shapes");
    const key = names[(n - 1) % Math.max(1, names.length)] || "shapes";
    return `<svg class="icn" viewBox="0 0 24 24" aria-hidden="true">${ICONS[key] || ICONS.shapes}</svg>`;
  }
  function titleHTML(project) {
    // small icons inside titles are off: the brand suns between titles replace them
    if (SUNS.length) return String(project.title).replace(/\s*\[img\d*\]/g, "").replace(/\s{2,}/g, " ").trim();
    return String(project.title).replace(/\[img(\d*)\]/g, (_, n) => inlineThumb(project, +n || 1));
  }

  // Space between repeats of a title
  let sepCount = 0;
  const LIGHT_TILES = ["#C6F432", "#F4EBD3"];
  const SUN_COLORS = ["#FFDD00", "#39B537", "#FF4000", "#46BEFF", "#3C35C3", "#FF7AC6", "#FF9500", "#E6007E", "#C6F432", "#00A6A0"];
  function sepHTML() {
    if (!SUNS.length) return `<span class="gap" aria-hidden="true"></span>`;
    const i = sepCount++;
    const u = SUNS[(i * 7 + Math.floor(Math.random() * 5)) % SUNS.length];
    const t = inColour(SUNS[(i * 5 + Math.floor(Math.random() * SUNS.length)) % SUNS.length], LINE_COLOURS[i % LINE_COLOURS.length]);   // lines go red, yellow, green, blue…
    return `<span class="gap sun-gap" aria-hidden="true">${sunOutline(t, t.t)}</span>`;
  }

  /* ---------- Hover preview: the project's images pop up over the text and follow the cursor ---------- */
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const peek = { el: null, x: 0, y: 0, tx: 0, ty: 0, vx: 0, on: false, timer: null, raf: 0, cache: new Map() };

  function peekItems(project) {
    // build (once per project) the stack of images; files load only now, on first hover
    if (peek.cache.has(project.slug)) return peek.cache.get(project.slug);
    // preview: [files] on a project picks which ones show here; otherwise its first 8
    const media = project.preview ? project.preview.map((src) => ({ src })) : (project.media || []).slice(0, 8);   // videos show their poster here
    const nodes = (media.length ? media : [{}]).map((m) => {
      const ar = m.ratio || "4/5";
      if (!m.src) {
        const s = document.createElement("span");
        s.className = "peek-img placeholder"; s.dataset.ratio = ar;
        return s;
      }
      const img = new Image();
      img.className = "peek-img"; img.alt = ""; img.decoding = "async"; img.dataset.ratio = ar;
      img.onerror = () => { if (img.dataset.f !== "1") { img.dataset.f = "1"; img.src = fullStill(m); } };
      img.onload = () => { img.dataset.ratio = `${img.naturalWidth}/${img.naturalHeight}`; if (img.classList.contains("on")) setPeekRatio(img); };
      img.src = thumbSrc(m);
      return img;
    });
    peek.cache.set(project.slug, nodes);
    return nodes;
  }
  function setPeekRatio(node) { peek.el.style.aspectRatio = node.dataset.ratio; }

  function showPeek(project, e) {
    if (!peek.el) {
      peek.el = document.createElement("div");
      peek.el.className = "peek"; peek.el.setAttribute("aria-hidden", "true");
      document.body.appendChild(peek.el);
    }
    const nodes = peekItems(project);
    peek.el.replaceChildren(...nodes);
    let i = 0;
    const show = () => {
      nodes.forEach((n, k) => n.classList.toggle("on", k === i));
      setPeekRatio(nodes[i]);
      i = (i + 1) % nodes.length;
    };
    show();
    clearInterval(peek.timer);
    if (nodes.length > 1) peek.timer = setInterval(show, 1200);
    if (!peek.on) { peek.x = peek.tx = e.clientX; peek.y = peek.ty = e.clientY; }
    peek.on = true;
    peek.el.classList.add("show");
    if (!peek.raf) peek.raf = requestAnimationFrame(movePeek);
  }
  function hidePeek() {
    peek.on = false;
    clearInterval(peek.timer);
    if (peek.el) peek.el.classList.remove("show");
  }
  function movePeek() {
    peek.raf = 0;
    if (!peek.el) return;
    const dx = peek.tx - peek.x;
    peek.x += dx * 0.18; peek.y += (peek.ty - peek.y) * 0.18;
    peek.vx += (dx * 0.04 - peek.vx) * 0.2;           // tilt follows movement
    const rot = Math.max(-8, Math.min(8, peek.vx));
    const w = peek.el.offsetWidth, h = peek.el.offsetHeight, gap = 28;
    const right = peek.x + gap + w < innerWidth - 12;                // room on the right of the cursor?
    const px = right ? peek.x + gap : peek.x - gap - w;
    const py = Math.max(12, Math.min(innerHeight - h - 12, peek.y - h / 2));
    peek.el.style.setProperty("--x", px + "px");
    peek.el.style.setProperty("--y", py + "px");
    peek.el.style.transformOrigin = right ? "0% 50%" : "100% 50%";
    peek.el.style.setProperty("--r", rot.toFixed(2) + "deg");
    if (peek.on || Math.abs(dx) > 0.5) peek.raf = requestAnimationFrame(movePeek);
  }
  if (canHover) {
    addEventListener("pointermove", (e) => { peek.tx = e.clientX; peek.ty = e.clientY; if (peek.on && !peek.raf) peek.raf = requestAnimationFrame(movePeek); }, { passive: true });
    addEventListener("scroll", () => { if (peek.on && !document.querySelector(".row:hover")) hidePeek(); }, { passive: true });
  }

  function setupRow(row, speed) {
    let text = null;
    if (STATIC_TITLES) {
      row.classList.add("static");
      const off = () => row.classList.remove("pressed");
      row.addEventListener("touchstart", () => row.classList.add("pressed"), { passive: true });
      ["touchend", "touchcancel", "touchmove"].forEach((ev) => row.addEventListener(ev, off, { passive: true }));
      addEventListener("pageshow", off);
    } else text = setupMarquee(row, $(".text-track", row), speed, 0.3);   // hovered line slows but keeps moving
    if (canHover && row._project) {
      if (!(row._project.media || []).some((m) => m.src)) return text;
      let wait;
      row.addEventListener("pointerenter", (e) => { clearTimeout(wait); wait = setTimeout(() => showPeek(row._project, { clientX: peek.tx || e.clientX, clientY: peek.ty || e.clientY }), 140); });
      row.addEventListener("pointerleave", () => { clearTimeout(wait); hidePeek(); });
      row.addEventListener("pointerdown", () => { clearTimeout(wait); hidePeek(); });
    }
    return text;
  }

  function setupMarquee(row, track, speed, hoverFactor) {
    const first = track.firstElementChild;
    const m = { row, track, speed: speed || -50, x: 0, w: 0, factor: 1, targetFactor: 1, dragging: false, moved: 0,
                css: !window.matchMedia("(hover: hover) and (pointer: fine)").matches };

    function fill() {
      // keep the original + clones so the loop is seamless
      while (track.children.length > 1) track.lastElementChild.remove();
      m.w = first.getBoundingClientRect().width;
      track.classList.add("ready");   // shown only once its copies are in place (no jump on load)
      if (!m.w) return;
      const needed = Math.ceil((row.clientWidth * 2) / m.w) + 1;
      for (let i = 0; i < needed; i++) {
        const c = first.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        // each repeat gets a different sun, in the same colour as the line
        const sl = c.querySelector(".sun-line");
        if (sl && SUNS.length) {
          const tmp = document.createElement("span");
          tmp.innerHTML = sunOutline(SUNS[Math.floor(Math.random() * SUNS.length)], sl.style.color);
          sl.replaceWith(tmp.firstChild);
        }
        track.appendChild(c);
      }
      if (m.css) {
        track.style.transform = "";
        track.style.setProperty("--mw", -m.w + "px");
        track.style.animation = reduceMotion ? "none" : `marquee ${(m.w / Math.abs(m.speed)).toFixed(2)}s linear infinite${m.speed > 0 ? " reverse" : ""}`;
      }
    }
    m.fill = fill;

    row.addEventListener("pointerenter", () => (m.targetFactor = hoverFactor));
    row.addEventListener("pointerleave", () => { m.targetFactor = 1; m.dragging = false; row.classList.remove("dragging"); });

    // drag to scrub
    let lastX = 0;
    row.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;   // phones: no swipe-scrub, a tap just opens
      m.dragging = true; m.moved = 0; lastX = e.clientX;
    });
    window.addEventListener("pointermove", (e) => {
      if (!m.dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      m.x += dx; m.moved += Math.abs(dx);
      if (m.moved > 4) row.classList.add("dragging");
    });
    window.addEventListener("pointerup", () => { m.dragging = false; row.classList.remove("dragging"); });
    row.addEventListener("click", (e) => { if (m.moved > 6) { e.preventDefault(); m.moved = 0; } });
    row.addEventListener("dragstart", (e) => e.preventDefault());

    // only animate lines that are on screen
    m.visible = true;
    if ("IntersectionObserver" in window) {
      if (!setupMarquee.io) setupMarquee.io = new IntersectionObserver((es) => es.forEach((e) => { const mm = e.target._m; if (!mm) return; mm.visible = e.isIntersecting; if (mm.css) mm.track.style.animationPlayState = e.isIntersecting ? "running" : "paused"; }), { rootMargin: "100px 0px" });
      row._m = m; setupMarquee.io.observe(row);
    }

    // phones: a short press flash only while the finger is down; cleared on lift, scroll or cancel
    if (m.css) {
      const off = () => row.classList.remove("pressed");
      row.addEventListener("touchstart", () => row.classList.add("pressed"), { passive: true });
      ["touchend", "touchcancel", "touchmove"].forEach((ev) => row.addEventListener(ev, off, { passive: true }));
      addEventListener("pageshow", off);
    }

    marquees.push(m);
    return m;
  }

  let last = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (document.hidden) { requestAnimationFrame(tick); return; }
    for (const m of marquees) {
      if (m.css || !m.w || (!m.visible && !m.dragging)) continue;
      m.factor += (m.targetFactor - m.factor) * Math.min(1, dt * 4);
      if (Math.abs(m.targetFactor - m.factor) < 0.01) m.factor = m.targetFactor;
      if (!m.dragging && !reduceMotion) m.x += m.speed * m.factor * dt;
      // wrap
      if (m.x <= -m.w) m.x += m.w;
      if (m.x > 0) m.x -= m.w;
      m.track.style.transform = `translate3d(${m.x}px,0,0)`;
    }
    requestAnimationFrame(tick);
  }

  function startMarquees() {
    const refill = () => marquees.forEach((m) => m.fill());
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      refill();
      // phones use CSS animations only; the JS loop is just for mouse devices
      if (!tick.on && marquees.some((m) => !m.css)) { tick.on = true; requestAnimationFrame(tick); }
    });
    if (startMarquees.done) return; startMarquees.done = true;
    let t, lastW = innerWidth;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (innerWidth !== lastW) { lastW = innerWidth; refill(); } }, 150); });
  }

  /* Tile band: rolls by itself; grab it (mouse or finger) to throw it either way */
  function rollBand(band, track) {
    let x = 0, v = 0, auto = -30, half = 0, drag = false, lastX = 0, lastT = 0, moved = 0;
    const measure = () => { half = track.offsetWidth / 2; };
    measure(); addEventListener("resize", measure);
    band.addEventListener("pointerdown", (e) => {
      drag = true; moved = 0; lastX = e.clientX; lastT = performance.now(); v = 0;
      band.setPointerCapture(e.pointerId); band.classList.add("grabbing");
    });
    band.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const now = performance.now(), dx = e.clientX - lastX;
      x += dx; moved += Math.abs(dx);
      v = dx / Math.max(1, now - lastT) * 1000;  // px per second, for the throw
      lastX = e.clientX; lastT = now;
    });
    const up = () => { drag = false; band.classList.remove("grabbing"); };
    band.addEventListener("pointerup", up); band.addEventListener("pointercancel", up);
    let prev = performance.now(), on = false, raf = 0, seen = !("IntersectionObserver" in window);
    // only runs while the band is on screen and the tab is visible
    const wake = () => { const want = seen && !document.hidden; if (want && !on) { on = true; prev = performance.now(); raf = requestAnimationFrame(step); } else if (!want && on) { on = false; cancelAnimationFrame(raf); } };
    if (!seen) new IntersectionObserver(([en]) => { seen = en.isIntersecting; wake(); }, { rootMargin: "100px 0px" }).observe(band);
    document.addEventListener("visibilitychange", wake);
    const step = (now) => {
      if (!on) return;
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (!drag) {
        v += (auto - v) * Math.min(1, dt * 1.6);   // a throw slows back down to the normal roll
        if (!reduceMotion || Math.abs(v - auto) > 1) x += v * dt;
      }
      if (half) { while (x <= -half) x += half; while (x > 0) x -= half; }
      track.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(step);
    };
    wake();
  }

  /* ---------- Homepage ---------- */
  function renderHome() {
    const rows = $(".rows");
    // index: the first SHOW lines are visible; a bar below opens the rest
    const SHOW = Infinity;   // every project is listed; no "All work" bar
    const strips = [];
    // header stays hidden while the tile band + projects fill the top; it slides in once you scroll past them
    if (STATIC_TITLES) document.body.classList.add("header-later");
    const headerCheck = () => {
      const marker = [".proj-rail-foot", ".rows-toggle", ".rows"].map((q) => document.querySelector(q)).find((el) => el && el.offsetParent);
      const end = marker ? marker.getBoundingClientRect().bottom : 0;
      document.body.classList.toggle("show-header", end < 0);
    };
    addEventListener("scroll", headerCheck, { passive: true });
    addEventListener("resize", headerCheck);
    requestAnimationFrame(headerCheck);
    // phones: projects as a sideways-swiping strip, like the Lab (CSS hides the moving list there)
    {
      document.body.classList.add("has-rail");
      const cards = PROJECTS.map((p, k) => {
        const first = (p.media || []).find((m) => m.src);
        const still = p.cover || (p.preview ? fullStill({ src: p.preview[0] }) : first ? fullStill(first) : "");
        // every card moves: its own loop video, else the project's first video, else its images take turns
        const vid = p.coverVideo || ((p.media || []).find((m) => isVideo(m.src)) || {}).src;
        const pics = p.cycle || (p.media || []).filter((m) => m.src && !isVideo(m.src)).slice(0, 6).map((m) => m.src);
        const art = p.still && still
          ? `<img src="${esc(still)}" alt="" loading="${k < 2 ? "eager" : "lazy"}" decoding="async">`
          : vid && !p.cycle
          ? `<video data-src="${esc(vid)}" poster="${esc(posterOf({ src: vid }))}" muted loop playsinline preload="none"></video>`
          : pics.length > 1
          ? `<div class="proj-cycle">${pics.map((src, i) => `<img src="${esc(src)}" alt="" loading="${k < 2 && !i ? "eager" : "lazy"}" decoding="async"${i ? "" : ' class="on"'}>`).join("")}</div>`
          : still
          ? `<img src="${esc(still)}" alt="" loading="${k < 2 ? "eager" : "lazy"}" decoding="async">`
          : (SUNS.length ? sunTile(inColour(SUNS[(k * 11) % SUNS.length], PRIMARY[k % PRIMARY.length])) : "");
        return `<a class="proj-card" href="project.html?p=${encodeURIComponent(p.slug)}">` +
          `<div class="proj-frame${p.coverFit === "contain" ? " fit" : ""}">${art}</div>` +
          `<span class="proj-title">${titleHTML(p)}<span class="go" aria-hidden="true">↗</span></span>` +
          `<span class="caption proj-meta">${esc([p.year, [].concat(p.category || []).join(" · ")].filter(Boolean).join("  "))}</span></a>`;
      }).join("");
      const wrap = document.createElement("div");
      wrap.className = "proj-rail-wrap";
      wrap.innerHTML = `<div class="proj-rail" aria-label="Projects, swipe sideways">${cards}</div>` +
        `<div class="proj-rail-foot caption"><span class="pg-count">1 / ${PROJECTS.length}</span><span>Swipe →</span></div>`;
      rows.before(wrap);
      const rail = $(".proj-rail", wrap), count = $(".pg-count", wrap);
      // cards that show several videos: play them only while the card is on screen
      const trio = [...wrap.querySelectorAll(".proj-frame video")];
      if (trio.length && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => es.forEach((en) => {
          const v = en.target;
          if (en.isIntersecting) { if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute("data-src"); } v.play().catch(() => {}); }
          else v.pause();
        }), { threshold: 0.3 });
        trio.forEach((v) => io.observe(v));
      }
      // image cards: show the next picture every 1.3 s while the card is on screen
      wrap.querySelectorAll(".proj-cycle").forEach((box) => {
        const imgs = [...box.children]; let i = 0, t = 0;
        const run = (on) => { clearInterval(t); if (on && !reduceMotion) t = setInterval(() => { const n = (i + 1) % imgs.length; if (!(imgs[n].complete && imgs[n].naturalWidth)) { imgs[n].loading = "eager"; return; } imgs[i].classList.remove("on"); i = n; imgs[i].classList.add("on"); }, 1300); };   /* only switch to a picture that has finished loading */
        if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => run(en.isIntersecting), { threshold: 0.3 }).observe(box);
      });
      rail.addEventListener("scroll", () => requestAnimationFrame(() => {
        const kids = [...rail.children], edge = rail.getBoundingClientRect().left + 14;
        let k = 0, best = Infinity;
        kids.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - edge); if (d < best) { best = d; k = i; } });
        if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) k = kids.length - 1;
        count.textContent = `${k + 1} / ${kids.length}`;
      }), { passive: true });
    }
    PROJECTS.forEach((p, k) => {
      if (strips.length) rows.appendChild(strips[0](k));
      const row = makeRow(p);
      rows.appendChild(row);
      setupRow(row, p.speed);
    });
    startMarquees();
    if (PROJECTS.length > SHOW) {
      const bar = document.createElement("button");
      bar.type = "button"; bar.className = "rows-toggle"; bar.setAttribute("aria-controls", "index");
      rows.after(bar);
      const shortH = () => { const k = rows.querySelectorAll(".row")[SHOW - 1]; return Math.floor(k.getBoundingClientRect().bottom - rows.getBoundingClientRect().top); };
      let open = false;
      const label = () => {
        bar.setAttribute("aria-expanded", String(open));
        bar.innerHTML = open
          ? `<span>Show less</span><span class="pm" aria-hidden="true"></span>`
          : `<span>All work</span><span class="count">${PROJECTS.length}</span><span class="pm" aria-hidden="true"></span>`;
      };
      const set = (o, animate) => {
        open = o; label();
        if (!animate) rows.style.transition = "none";
        if (o) { rows.style.maxHeight = rows.scrollHeight + "px"; }
        else {
          if (rows.style.maxHeight === "none" || !rows.style.maxHeight) rows.style.maxHeight = rows.scrollHeight + "px";
          void rows.offsetHeight;
          rows.style.maxHeight = shortH() + "px";
        }
        if (!animate) { void rows.offsetHeight; rows.style.transition = ""; }
      };
      rows.addEventListener("transitionend", () => { if (open) rows.style.maxHeight = "none"; });
      bar.addEventListener("click", () => {
        const wasOpen = open; set(!open, true);
        if (wasOpen) rows.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      set(false, false);
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { if (!open) set(false, false); });
      let rt, rw = innerWidth; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (innerWidth !== rw) { rw = innerWidth; if (!open) set(false, false); } }, 150); });
    }

    const info = SITE.information;
    $(".information").innerHTML =
      `<p class="info-statement${info.portrait ? " has-portrait" : ""}">${info.statement}</p>` +
      (info.portrait ? `<figure class="info-portrait"><img src="${esc(info.portrait)}" alt="Guy Shani" loading="lazy" decoding="async"></figure>` : "") +
      info.blocks.map((bl) => bl.featured ? featuredHTML() : bl.socials ?
        `<div class="info-block"><span class="caption">Socials</span><ul>${(SITE.socials || []).map((x) => {
          const ext = /^https?:/.test(x.href);
          return `<li><a href="${esc(x.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(x.label)}${ext ? "&thinsp;↗" : ""}</a></li>`;
        }).join("")}</ul></div>` :
        `<div class="info-block"><span class="caption">${esc(bl.label)}</span>` +
        (bl.items ? `<ul>${bl.items.map((x) => `<li>${x}</li>`).join("")}</ul>` : bl.html || "") + `</div>`).join("") +
      (info.blocks.some((bl) => bl.featured) ? "" : featuredHTML());
  }

  /* ---------- Featured in (press / exhibitions / awards) ---------- */
  function featuredHTML(onlySlug) {
    const list = (SITE.featured || []).filter((f) => !onlySlug || f.project === onlySlug);
    if (!list.length) return "";
    const items = list.map((f) => {
      const where = f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.where)}&thinsp;↗</a>` : esc(f.where);
      return `<li><span class="f-year">${esc(f.year || "")}</span>${where}</li>`;
    }).join("");
    const note = SITE.featuredIsSample ? `<span class="f-note">Sample</span>` : "";
    return `<div class="info-block featured-list${onlySlug ? " compact" : ""}"${onlySlug ? "" : ' id="featured"'}><span class="caption">${onlySlug ? "Featured in" : "Featured"}${note}</span><ul>${items}</ul></div>`;
  }

  /* ---------- Project page ---------- */
  /* Gallery: items are laid out in rows. Every item in a row has the same height, so rows
     never have holes. Start a new row with  row: true  on an item (keeps a series together).
     w / h = the file's pixel size (stops the page jumping while files load).
     Desktop: one row per group. Phones: groups are split into pairs. */
  const ratioOf = (m) => (m.w && m.h ? m.w / m.h : m.ratio ? (([a, b]) => a / b)(String(m.ratio).split("/").map(Number)) : 1);
  function mediaHTML(m, first, ctrl) {
    const r = ratioOf(m);
    const st = `style="--r:${r.toFixed(4)}"`;
    if (!m.src) return `<figure class="media placeholder" ${st}></figure>`;
    const alt = esc(m.alt || m.caption || "");
    const wh = m.w && m.h ? ` width="${m.w}" height="${m.h}"` : "";
    const el = isVideo(m.src)
      ? `<video data-src="${esc(m.src)}" poster="${esc(posterOf(m))}"${wh} muted loop playsinline${ctrl ? " controls" : ""} preload="none" aria-label="${alt}"></video>`
      : `<img src="${esc(m.src)}"${GALLERY_SCROLL ? "" : ` srcset="${esc(thumbSrc(m))} 640w, ${esc(m.src)} ${m.w || 2000}w" sizes="${m._sizes || "50vw"}"`} alt="${alt}"${wh} ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" ${fallback(m)}>`;
    return `<figure class="media${isVideo(m.src) ? " is-video" : ""}" ${st}>${el}</figure>`;
  }
  /* Project pages: true = the images sit in one sideways-scrolling strip; false = rows */
  const GALLERY_SCROLL = true;
  function scrollStrip(root, figs) {
    root.classList.add("h-scroll");
    const strip = document.createElement("div");
    strip.className = "g-strip";
    figs.forEach((f) => strip.appendChild(f));
    const foot = document.createElement("div");
    foot.className = "g-foot caption";
    foot.innerHTML = `<span class="g-count">1 / ${figs.length}</span><span>${canHover ? "Drag or scroll →" : "Swipe →"}</span>`;
    root.replaceChildren(strip, foot);
    const count = $(".g-count", foot);
    const update = () => {
      let k = 0, best = Infinity; const edge = strip.getBoundingClientRect().left;
      figs.forEach((f, i) => { const d = Math.abs(f.getBoundingClientRect().left - edge - 14); if (d < best) { best = d; k = i; } });
      if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4) k = figs.length - 1;
      count.textContent = `${k + 1} / ${figs.length}`;
    };
    strip.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    // nothing to scroll (one piece, or everything fits): no counter / hint
    const fits = () => { foot.style.visibility = strip.scrollWidth <= strip.clientWidth + 2 ? "hidden" : ""; };
    requestAnimationFrame(fits); addEventListener("resize", fits); figs.forEach((f) => f.querySelector("img") && f.querySelector("img").addEventListener("load", fits));
    // mouse: drag to move
    let down = false, sx = 0, sl = 0, moved = 0;
    strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("video[controls]")) return; down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft; strip.classList.add("grab"); });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); strip.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { down = false; strip.classList.remove("grab"); });
    strip.addEventListener("click", (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    strip.addEventListener("dragstart", (e) => e.preventDefault());
    // no wheel hijacking: trackpads scroll sideways natively, mice can drag
  }
  function buildGallery(root, media, ctrl) {
    // groups (a new one starts at  row: true)
    const groups = [];
    media.forEach((m) => { if (m.row || !groups.length) groups.push([]); groups[groups.length - 1].push(m); });
    groups.forEach((g) => { const sum = g.reduce((t, m) => t + ratioOf(m), 0); g.forEach((m) => { m._sizes = `(max-width: 760px) 50vw, ${Math.max(20, Math.round(100 * ratioOf(m) / sum))}vw`; }); });
    root.innerHTML = media.map((m, k) => mediaHTML(m, k === 0, ctrl)).join("");
    const figs = [...root.children];
    if (GALLERY_SCROLL) return scrollStrip(root, figs);
    let gi = 0; const owner = media.map((m, k) => (k && m.row ? ++gi : gi));
    const mq = matchMedia("(max-width: 760px)");
    const layout = () => {
      const per = mq.matches ? 2 : Infinity;
      const rows = [];
      groups.forEach((g, n) => {
        const items = figs.filter((_, k) => owner[k] === n);
        for (let i = 0; i < items.length; i += per) rows.push(items.slice(i, i + per));
      });
      const frag = document.createDocumentFragment();
      rows.forEach((items) => {
        const row = document.createElement("div");
        row.className = "g-row";
        row.style.setProperty("--sr", items.reduce((t, f) => t + parseFloat(f.style.getPropertyValue("--r")), 0).toFixed(4));
        row.style.setProperty("--k", items.length);
        items.forEach((f) => row.appendChild(f));
        frag.appendChild(row);
      });
      root.replaceChildren(frag);
    };
    layout();
    mq.addEventListener ? mq.addEventListener("change", layout) : mq.addListener(layout);
  }

  /* Videos only download when on screen, and pause when scrolled away.
     Reduced-motion or data-saver users get the poster + a play button instead. */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
  function lazyVideos(root) {
    const vids = [...root.querySelectorAll("video[data-src]")];
    if (!vids.length) return;
    const load = (v) => { if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute("data-src"); } };
    if (calm) { vids.forEach((v) => { v.controls = true; v.addEventListener("play", () => load(v), { once: true }); v.preload = "none"; }); return; }
    if (!("IntersectionObserver" in window)) { vids.forEach((v) => { load(v); v.play().catch(() => {}); }); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) { load(v); if (!v._userPaused) v.play().catch(() => {}); }
      else if (!v.paused) { v._autoPause = true; v.pause(); }
    }), { rootMargin: "200px 0px", threshold: 0.15 });
    vids.forEach((v) => {
      io.observe(v);
      // if you pause it yourself it stays paused; pressing play again lets it auto-play again
      v.addEventListener("pause", () => { if (v._autoPause) v._autoPause = false; else v._userPaused = true; });
      v.addEventListener("play", () => { v._userPaused = false; load(v); });
      // only one video makes sound at a time
      v.addEventListener("volumechange", () => {
        if (!v.muted) root.querySelectorAll("video").forEach((o) => { if (o !== v) o.muted = true; });
      });
    });
  }

  function renderProject() {
    const slug = new URLSearchParams(location.search).get("p");
    const i = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
    const p = PROJECTS[i];
    if (!p) return;
    document.title = `${stripTags(p.title)} · ${SITE.name}`;

    const cats = [].concat(p.category || []).join(" · ");
    const meta = [["Year", p.year]].filter((r) => r[1]);   // project details: year only
    $(".project-head").innerHTML =
      `<div class="project-meta caption"><a class="back" href="index.html#index">← Back</a>${meta.map(([k, v]) => `<div><span class="k">${k}</span>${esc(v)}</div>`).join("")}</div>` +
      `<div class="project-text">${p.description || ""}` +
      ((p.links || []).length ? `<p class="project-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</p>` : "") +
      `${featuredHTML(p.slug)}</div>`;

    if (p.page) {   // a project with its own page: shown full length, the page scrolls
      document.body.classList.add("case");
      document.head.insertAdjacentHTML("beforeend", '<style>body[data-page="project"].case{height:auto;overflow:visible;display:block}body[data-page="project"].case>main{display:block}.case-frame{display:block;width:100%;min-height:80vh;border:0;background:var(--bg)}</style>');
      const g = $(".gallery");
      g.innerHTML = `<iframe class="case-frame" src="${esc(p.page)}" title="${esc(stripTags(p.title))}" scrolling="no"></iframe>`;
      const f = g.firstElementChild;
      const fit = () => { try { f.style.height = f.contentDocument.documentElement.scrollHeight + "px"; } catch (e) {} };
      f.addEventListener("load", () => { fit(); try { new ResizeObserver(fit).observe(f.contentDocument.body); } catch (e) {} setTimeout(fit, 600); });
      addEventListener("resize", fit);
    } else {
      buildGallery($(".gallery"), p.media || [], !!p.controls);   // video controls only where a project sets  controls: true
      lazyVideos($(".gallery"));
    }
    // Back: return to the exact spot on the homepage when we came from it
    // Back sits in the header, set like the other menu links (it stays at the top while you scroll)
    const nav = $(".site-header nav");
    if (nav) nav.insertAdjacentHTML("afterbegin", `<a class="back-h" href="index.html#index">← Back</a>`);
    document.querySelectorAll(".project-meta .back, .back-h").forEach((back) => back.addEventListener("click", (e) => {
      try {
        const ref = document.referrer && new URL(document.referrer);
        if (ref && ref.origin === location.origin && /(index\.html)?$/.test(ref.pathname) && !/project\.html/.test(ref.pathname) && history.length > 1) {
          e.preventDefault(); history.back();
        }
      } catch (err) {}
    }));

    const next = PROJECTS[(i + 1) % PROJECTS.length];
    if (next && PROJECTS.length > 1) {
      const wrap = $(".next");
      wrap.innerHTML = `<span class="caption">Next project</span>`;
      const row = makeRow(next);
      wrap.appendChild(row);
      setupRow(row, next.speed);
      startMarquees();
    }
  }

  /* ---------- In-page links (Lab, Information, Featured) ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function scrollToId(id, smooth) {
    const el = document.getElementById(id);
    if (!el) return false;
    const behavior = smooth && !reduce ? "smooth" : "auto";
    if (id === "information" && el.children.length) {
      // frame the information itself (statement to last block), not the white space above it
      const kids = [...el.children], top = Math.min(...kids.map((k) => k.getBoundingClientRect().top)), bottom = Math.max(...kids.map((k) => k.getBoundingClientRect().bottom));
      const head = ($(".site-header") || { offsetHeight: 0 }).offsetHeight, room = innerHeight - head, h = bottom - top;
      const y = scrollY + top - head - (h < room ? (room - h) / 2 : 24);
      window.scrollTo({ top: Math.max(0, y), behavior });
    } else el.scrollIntoView({ behavior, block: "start" });
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    return true;
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href*='#']");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const [file, id] = a.getAttribute("href").split("#");
    const here = !file || (page === "home" && /(^|\/)index\.html$/.test(file));
    if (here && id && scrollToId(id, true)) e.preventDefault();
  });

  /* ---------- "Scroll for more" cue: a thin moving title row pinned to the bottom (desktop home only, CSS hides it on phones) ---------- */
  function scrollCue() {
    if (!SUNS.length) return;
    const el = document.createElement("button");
    el.type = "button"; el.className = "scroll-cue"; el.setAttribute("aria-label", "Scroll for more");
    // colour tiles like the footer band: red, yellow, green, blue; dark ink on yellow, off-white on the rest
    const unit = (i) => { const c = PRIMARY[i % PRIMARY.length], ink = c === "#FFDD00" ? "#111" : OFFWHITE;
      return `<span class="cue-item" style="background:${c};color:${ink}"><span>Scroll for <i>more</i></span><span class="cue-arrows" style="--d:${(i % 8) * -0.12}s"><b>↓</b><b>↓</b><b>↓</b></span></span>`; };
    el.innerHTML = `<span class="cue-track" aria-hidden="true"></span>`;
    document.body.appendChild(el);
    // Each half of the track must be wider than the screen, or a gap shows as it loops.
    // Build enough tiles for this screen, then loop at a steady speed (about 45px a second).
    const track = el.firstChild;
    let builtFor = 0;
    const fill = () => {
      const w = Math.max(innerWidth, screen.width || 0);
      if (w <= builtFor) return;
      let n = 4, half;
      do { n += 4; track.innerHTML = Array.from({ length: n }, (_, i) => unit(i)).join(""); half = track.scrollWidth; } while (half < w + 200 && n < 200);
      track.innerHTML += track.innerHTML;
      track.style.animationDuration = Math.round(half / 45) + "s";
      builtFor = w;
    };
    fill();
    addEventListener("resize", fill);
    // the web font can load after the first measure and change the widths: measure again then
    if (document.fonts) document.fonts.ready.then(() => { builtFor = 0; fill(); });
    const update = () => el.classList.toggle("gone", scrollY > 60 || document.documentElement.scrollHeight - innerHeight < 80);
    addEventListener("scroll", update, { passive: true }); addEventListener("resize", update);
    el.addEventListener("click", () => window.scrollBy({ top: innerHeight * 0.85, behavior: "smooth" }));
    setTimeout(() => { el.classList.add("in"); update(); }, 900);
  }

  renderHeader();
  renderFooter();
  footerBand();
  if (page === "home") { renderHome(); scrollCue(); }
  if (page === "project") {
    // a project always opens at the top (also when you arrive from "Next project")
    try { history.scrollRestoration = "manual"; } catch (e) {}
    renderProject();
    scrollTo(0, 0);
    addEventListener("pageshow", () => scrollTo(0, 0));
  }

  // Content is built by script, so the browser's own jump to #hash happens too early: redo it.
  if (location.hash) {
    const id = decodeURIComponent(location.hash.slice(1));
    const go = () => scrollToId(id, false);
    requestAnimationFrame(go);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(go, 60));
  }
})();
