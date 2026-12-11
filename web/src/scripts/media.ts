import Lenis from "lenis";
import "lenis/dist/lenis.css";
// Site-wide media behaviour (runs on every page, including after view-transition navigations):
// 1. videos in write-ups play silently on a loop while on screen (like a GIF), pause when off screen
// 2. click any write-up photo to open it large; arrows / keys / swipe flip through that page's photos
// 3. sections and media fade up gently as they scroll into view

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Momentum scrolling for the whole site (eases to a stop instead of jumping). Off for reduced motion.
// While a sideways row is passing the middle of the screen, the page keeps moving, just slower, and the rest of the
// scroll goes into sliding the row. Text above and below stays in view the whole time.
let slowFactor: () => number = () => 1;
const lenis = reduce ? null : new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true,
  virtualScroll: (d: { deltaX: number; deltaY: number }) => { d.deltaY *= slowFactor(); return true; } });
if (lenis) { const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }

// Momentum details: stacks and notes lean a little with scroll speed (from Lenis velocity)
if (lenis) lenis.on("scroll", (l: Lenis) => {
  const v = Math.max(-1, Math.min(1, l.velocity / 40)).toFixed(3);
  document.querySelectorAll<HTMLElement>(".stack, .stack-hint").forEach((el) => el.style.setProperty("--vel", v));
});

// Parallax background grid: it moves at 25% of the scroll speed, so it feels further back than the page.
if (!reduce) {
  const root = document.documentElement;
  const par = () => { root.style.setProperty("--grid-y", `${(-scrollY * 0.25) % 48}px`); requestAnimationFrame(par); };
  requestAnimationFrame(par);
}

function autoplayVideos() {
  const vids = [...document.querySelectorAll<HTMLVideoElement>(".prose video, .video-grid video")];
  if (!vids.length) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: 0.25 });
  for (const v of vids) {
    v.muted = true; v.loop = true; v.playsInline = true; v.removeAttribute("controls");
    // size the box to the real video shape once known (no black bars / gaps in photo strips)
    const fit = () => { if (v.videoWidth) { v.style.aspectRatio = `${v.videoWidth} / ${v.videoHeight}`; v.classList.toggle("portrait", v.videoHeight > v.videoWidth); } };
    v.addEventListener("loadedmetadata", fit); fit();
    io.observe(v);
  }
}

function lightbox() {
  const imgs = [...document.querySelectorAll<HTMLImageElement>(".prose img, .photo-grid img")].filter((i) => !i.closest("a"));
  if (!imgs.length) return;
  let box = document.querySelector<HTMLDivElement>(".lb");
  if (!box) {
    box = document.createElement("div");
    box.className = "lb";
    box.innerHTML = `<button class="lb-x" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button>
      <figure><img alt="" /><figcaption></figcaption></figure><button class="lb-next" aria-label="Next">›</button><span class="lb-n"></span>`;
    document.body.append(box);
  }
  const img = box.querySelector("img")!, cap = box.querySelector("figcaption")!, n = box.querySelector(".lb-n")!;
  let i = 0;
  const show = (k: number) => {
    i = (k + imgs.length) % imgs.length;
    const src = imgs[i];
    img.src = src.currentSrc || src.src; img.alt = src.alt;
    cap.textContent = src.closest("figure")?.querySelector("figcaption")?.textContent || src.alt || "";
    n.textContent = `${i + 1} / ${imgs.length}`;
  };
  const open = (k: number) => { show(k); box!.classList.add("open"); lenis?.stop(); };
  const close = () => { box!.classList.remove("open"); lenis?.start(); };
  imgs.forEach((im, k) => {
    im.addEventListener("lb-open", () => open(k));
    if (im.closest(".stack")) return; // in a stack, a click flips the pile instead
    im.style.cursor = "zoom-in"; im.addEventListener("click", () => open(k));
  });
  box.querySelector(".lb-x")!.addEventListener("click", close);
  box.querySelector(".lb-prev")!.addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
  box.querySelector(".lb-next")!.addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  let x0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
  document.addEventListener("keydown", (e) => {
    if (!box!.classList.contains("open")) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1);
  });
}


// Photo stacks: a group of 3+ photos (no videos) becomes a pile of cards. Click the pile (or the arrows) to
// send the top photo to the back; the expand button opens it in the lightbox.
function stacks() {
  const groups = [...document.querySelectorAll<HTMLElement>(".prose .fig-grid, .prose .montage")]
    .filter((g) => !g.dataset.stacked && g.querySelectorAll(":scope > figure").length >= 3 && !g.querySelector("video"));
  for (const g of groups) {
    g.dataset.stacked = "1";
    const figs = [...g.querySelectorAll<HTMLElement>(":scope > figure")];
    const wrap = document.createElement("div");
    wrap.className = "stack";
    wrap.innerHTML = `<div class="stack-side"><span class="stack-n"></span><p class="stack-cap"></p>
      <div class="stack-btns"><button type="button" class="stack-prev" aria-label="Previous photo">←</button>
      <button type="button" class="stack-next" aria-label="Next photo">→</button>
      <button type="button" class="stack-open" aria-label="View large">View large</button></div></div><div class="stack-pile"><span class="stack-hint" aria-hidden="true"><svg viewBox="0 0 120 90" width="72" height="54" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M112 10 C 92 4, 66 10, 60 30 C 55 47, 78 52, 80 38 C 82 24, 58 26, 44 44 C 34 57, 26 68, 12 80"/><path pathLength="1" class="head" d="M15 64 L12 80 L27 76"/></svg><span>click to flip</span></span></div>`;
    const pile = wrap.querySelector<HTMLElement>(".stack-pile")!;
    figs.forEach((f) => pile.append(f));
    g.replaceWith(wrap);
    let order = figs.map((_, k) => k);
    const tilt = [-4, 3, -2, 5, -5, 2, -3];
    const lay = () => {
      order.forEach((k, pos) => {
        const f = figs[k];
        f.style.zIndex = String(figs.length - pos);
        f.style.transform = pos === 0 ? "rotate(0deg)" : `translate(${pos * 10}px, ${pos * 6}px) rotate(${tilt[k % tilt.length]}deg) scale(${1 - pos * 0.03})`;
        f.style.opacity = pos < 4 ? "1" : "0";
        f.classList.toggle("top", pos === 0);
      });
      const top = figs[order[0]];
      wrap.querySelector(".stack-n")!.textContent = `${String(order[0] + 1).padStart(2, "0")} / ${String(figs.length).padStart(2, "0")}`;
      wrap.querySelector(".stack-cap")!.textContent = top.querySelector("figcaption")?.textContent || "";
      const hint = wrap.querySelector<HTMLElement>(".stack-hint"), im = top.querySelector("img");
      const place = () => {
        if (!hint || !im) return;
        const pr = pile.getBoundingClientRect(), ir = im.getBoundingClientRect();
        if (!ir.width) return;
        hint.style.left = `${Math.min(ir.right - pr.left - 18, pr.width - hint.offsetWidth)}px`;  // arrow tip at the top photo's top-right corner, but never past the pile (so it can't cover the photo beside it)
        hint.style.top = `${ir.top - pr.top - 48}px`;
      };
      place(); requestAnimationFrame(place); setTimeout(place, 700); setTimeout(place, 1600);
      if (im && !im.complete) { im.loading = "eager"; im.addEventListener("load", place, { once: true }); }
      if (!(wrap as any)._io) { (wrap as any)._io = new IntersectionObserver((es) => es[0].isIntersecting && setTimeout(place, 750)); (wrap as any)._io.observe(wrap); }
    };
    const next = () => { wrap.classList.add("used"); const f = figs[order[0]]; f.classList.add("out"); setTimeout(() => f.classList.remove("out"), 380); order = [...order.slice(1), order[0]]; lay(); };
    const prev = () => { order = [order[order.length - 1], ...order.slice(0, -1)]; lay(); };
    pile.addEventListener("click", next);
    wrap.querySelector(".stack-next")!.addEventListener("click", next);
    wrap.querySelector(".stack-prev")!.addEventListener("click", prev);
    wrap.querySelector(".stack-open")!.addEventListener("click", () => figs[order[0]].querySelector("img")?.dispatchEvent(new CustomEvent("lb-open", { bubbles: true })));
    lay();
    addEventListener("resize", lay);
  }
}


// Size by position, like headings: the first media block in each section is the "lead" (big); the rest are smaller.
function leads() {
  const MEDIA = ":scope > :is(.fig, .fig-grid, .montage, .stack, .fig-wide, figure, .video-grid)";
  document.querySelectorAll<HTMLElement>(".step .prose, .case-intro").forEach((pr) => {
    const blocks = [...pr.querySelectorAll<HTMLElement>(MEDIA)];
    blocks.forEach((b, k) => b.classList.add(k === 0 ? "lead" : "minor"));
  });
}

// Rows wider than the screen: pin them while you scroll down and slide them sideways with the scroll,
// so scrolling the page moves through every photo/video. Normal sideways scroll on phones.
let pageId = 0;
function pinRows() {
  if (reduce || !lenis || innerWidth < 760) return;
  const Z = 0.34; // the band in the middle of the screen (as a share of its height) where a row slides
  const rows: { row: HTMLElement; extra: number; x: number }[] = [];
  const scan = () => {
    document.querySelectorAll<HTMLElement>(".prose .fig-grid, .prose .montage, .reel-track").forEach((row) => {
      if (row.querySelectorAll(":scope > figure").length < 2 || row.classList.contains("slide-row")) return;
      if (row.scrollWidth - row.clientWidth < 60) return;
      row.classList.add("slide-row");
      rows.push({ row, extra: 0, x: 0 });
    });
    rows.forEach((r) => (r.extra = r.row.scrollWidth - r.row.clientWidth));
  };
  // where a row is in the band: 0 = just entering from below, 1 = leaving at the top
  const progress = (r: HTMLElement, ahead = 0) => {
    const b = r.getBoundingClientRect(), c = b.top - ahead + b.height / 2, band = Z * innerHeight;
    return ((0.5 + Z / 2) * innerHeight - c) / band;
  };
  slowFactor = () => {
    const band = Z * innerHeight;
    const ahead = lenis.targetScroll - lenis.animatedScroll; // judge by where the page is heading, so a fast flick can't skip a row
    for (const r of rows) {
      if (!document.contains(r.row)) continue;
      const p = progress(r.row, ahead);
      if (p > -0.02 && p < 1.02) return band / (band + r.extra); // page moves slowly; the rest slides the row
    }
    return 1;
  };
  const tick = () => {
    rows.forEach((r) => {
      const goal = Math.min(1, Math.max(0, progress(r.row))) * r.extra;
      r.x += (goal - r.x) * 0.14; // eased: momentum, no jumps
      r.row.scrollLeft = r.x;
    });
    if (page === pageId) requestAnimationFrame(tick); // keep running until the next page loads
  };
  const page = ++pageId;
  let t0 = 0;
  const later = () => { clearTimeout(t0); t0 = window.setTimeout(scan, 120); };
  scan(); requestAnimationFrame(tick);
  addEventListener("resize", later);
  // rows only get wide once their photos/videos have a size, so re-check whenever any of them resizes
  const ro = new ResizeObserver(later);
  document.querySelectorAll(".prose .fig-grid > figure, .prose .montage > figure, .reel-track > figure").forEach((f) => ro.observe(f));
}

// Fill empty space: a single photo/video right after a stack moves into the stack row, to its right.
function asides() {
  document.querySelectorAll<HTMLElement>(".stack").forEach((st) => {
    const nx = st.nextElementSibling as HTMLElement | null;
    if (!nx || st.querySelector(".stack-aside")) return;
    const single = nx.matches("figure.fig") || (nx.matches(".fig-grid, .montage") && nx.querySelectorAll("figure").length === 1) ? nx : null;
    if (!single) return;
    single.classList.add("stack-aside");
    st.append(single);
    st.classList.add("has-aside");
  });
}

// A single photo that comes after a block of text sits to the right of that text (not alone underneath it).
function besideText() {
  if (innerWidth < 1100) return;
  document.querySelectorAll<HTMLElement>(".step .prose").forEach((pr) => {
    [...pr.children].forEach((el) => {
      const isSingle = (el.matches("figure.fig") || (el.matches(".fig-grid, .montage") && el.querySelectorAll("figure").length === 1)) && !el.querySelector("video");
      if (!isSingle) return;
      let first = el.previousElementSibling as HTMLElement | null, run: HTMLElement | null = null;
      while (first && first.matches("p, ul, ol, h3, h4")) { run = first; first = first.previousElementSibling as HTMLElement | null; }
      if (!run) return;
      el.classList.add("beside");
      run.before(el);
    });
  });
}

function figNumbers() {
  document.querySelectorAll<HTMLElement>(".step").forEach((st, si) => {
    let n = 0;
    st.querySelectorAll<HTMLElement>(".prose figure:not(.stack-pile figure) figcaption, .video-grid figcaption, .stack-cap").forEach((c) => {
      if (c.dataset.fig) return;
      n++; c.dataset.fig = `FIG. ${si + 1}.${n}`;
    });
  });
}

function reveal() {
  if (reduce) return;
  const els = document.querySelectorAll<HTMLElement>(".step, .folder, .card, .fig-grid, .montage, .stack, .fig, .fig-wide, .reel, .profile, .contact");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: no animation
    el.classList.add("rv");
    const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("card")) : [];
    if (el.classList.contains("card")) el.style.transitionDelay = `${(sibs.indexOf(el) % 4) * 70}ms`;
    io.observe(el);
  });
}

document.addEventListener("astro:page-load", () => { stacks(); asides(); leads(); besideText(); autoplayVideos(); lightbox(); reveal(); pinRows(); figNumbers(); });
