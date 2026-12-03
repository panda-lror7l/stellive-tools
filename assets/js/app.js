/* =========================================================
   STELLIVE TOOLS — app.js
   테마 이어받기 · 최애 상징색 · 별 배경 · 등장 애니메이션
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const root = document.documentElement;

  /* ---------------- 테마 ----------------
     스텔 노트와 같은 오리진이라 localStorage 키를 그대로 나눠 쓴다. */
  const THEME_KEY = "stellive-portal-theme";
  const FAV_KEY = "stellive-portal-fav";
  const themeBtn = $("#themeToggle");

  const canvas = $("#starfield");
  const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let skyCtx = null, skyStars = [], skyWish = null, skyRaf = 0;

  const BG_DARK = [5 / 255, 6 / 255, 15 / 255];
  const BG_LIGHT = [246 / 255, 247 / 255, 252 / 255];

  /* 상징색은 스텔라이브 공식 멤버 페이지의 포인트 컬러. */
  const MEMBERS = [
    { id: "yuni", name: "아야츠노 유니", color: "#ad97f3" },
    { id: "huya", name: "사키하네 후야", color: "#5c457f" },
    { id: "hina", name: "시라유키 히나", color: "#d0a382" },
    { id: "mashiro", name: "네네코 마시로", color: "#540a0a" },
    { id: "lize", name: "아카네 리제", color: "#7d3635" },
    { id: "tabi", name: "아라하시 타비", color: "#a9e5ff" },
    { id: "shibuki", name: "텐코 시부키", color: "#d7c6e8" },
    { id: "rin", name: "아오쿠모 린", color: "#4d7dcd" },
    { id: "nana", name: "하나코 나나", color: "#ff8ca1" },
    { id: "riko", name: "유즈하 리코", color: "#8fe1b0" },
    { id: "toa", name: "시즈키 토아", color: "#9347a1" },
    { id: "rang", name: "코가네 랑", color: "#ffc14b" },
    { id: "hiyori", name: "하나요 히요리", color: "#f4a5c2" },
    { id: "mary", name: "토키노 메리", color: "#efd379" },
    { id: "gangji", name: "강지", color: "#8182b8" }
  ];

  function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
    if (!m) return [1, 1, 1];
    const n = parseInt(m[1], 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  function rgbToHsl(r, g, b) {
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h;
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
    return [h, s, l];
  }
  function hslToHex(h, s, l) {
    const f = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    let r, g, b;
    if (s === 0) { r = g = b = l; }
    else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3);
    }
    return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");
  }
  function relLum(rgb) {
    const c = rgb.map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrastRatio(a, b) {
    const x = relLum(a), y = relLum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function fitContrast(rgb, bg, target) {
    const hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    const dark = bg === BG_DARK;
    const s = Math.max(hsl[1], dark ? 0.55 : 0.52);
    let l = hsl[2];
    for (let i = 0; i < 80; i++) {
      const hex = hslToHex(hsl[0], s, l);
      if (contrastRatio(hexToRgb(hex), bg) >= target) return hex;
      l = Math.max(0, Math.min(1, l + (dark ? 0.01 : -0.01)));
      if (l === 0 || l === 1) break;
    }
    return hslToHex(hsl[0], s, l);
  }
  function paletteOf(hex, mode) {
    const dark = mode !== "light";
    const bg = dark ? BG_DARK : BG_LIGHT;
    const base = hexToRgb(hex);
    const hsl = rgbToHsl(base[0], base[1], base[2]);
    const p2 = fitContrast(base, bg, dark ? 5 : 4.6);
    const l2 = rgbToHsl.apply(null, hexToRgb(p2))[2];
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const p1 = fitContrast(
      hexToRgb(hslToHex(hsl[0], Math.max(hsl[1], 0.6), clamp01(l2 + (dark ? 0.12 : -0.1)))),
      bg, dark ? 5.5 : 5
    );
    const p3 = fitContrast(
      hexToRgb(hslToHex((hsl[0] + (dark ? 20 : -20) / 360 + 1) % 1, Math.max(hsl[1], 0.5), clamp01(l2 + (dark ? 0.03 : -0.03)))),
      bg, dark ? 4.8 : 4.5
    );
    return { p1: p1, p2: p2, p3: p3 };
  }

  function readFav() {
    try {
      const v = JSON.parse(localStorage.getItem(FAV_KEY) || "null");
      if (v && v.id && v.dark && v.light) return v;
    } catch (e) {}
    return null;
  }
  function writeFav(v) {
    try {
      if (v) localStorage.setItem(FAV_KEY, JSON.stringify(v));
      else localStorage.removeItem(FAV_KEY);
    } catch (e) {}
  }
  function favEntry(id) {
    const m = MEMBERS.find((x) => x.id === id);
    if (!m) return null;
    return { id: m.id, color: m.color, dark: paletteOf(m.color, "dark"), light: paletteOf(m.color, "light") };
  }

  function applyFavPalette() {
    const v = readFav();
    if (!v) {
      root.removeAttribute("data-fav");
      ["--p1", "--p2", "--p3", "--accent"].forEach((k) => root.style.removeProperty(k));
      paintFavMark(null);
      return;
    }
    const mode = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const p = v[mode] || v.dark;
    root.style.setProperty("--p1", p.p1);
    root.style.setProperty("--p2", p.p2);
    root.style.setProperty("--p3", p.p3);
    root.style.setProperty("--accent", p.p2);
    root.setAttribute("data-fav", v.id);
    paintFavMark(v.id);
  }

  function applyTheme(mode) {
    root.setAttribute("data-theme", mode);
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(mode === "light"));
    const meta = document.querySelector('meta[name="theme-color"]:not([media])') ||
      document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#f7f7ff" : "#05060f");
    applyFavPalette();
    repaintSky();
  }

  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(saved || (prefersLight ? "light" : "dark"));
  })();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* 스텔 노트에서 테마를 바꾼 채 다른 탭으로 돌아오면 여기서도 따라간다. */
  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) applyTheme(e.newValue === "light" ? "light" : "dark");
    if (e.key === FAV_KEY) applyFavPalette();
  });

  /* ---------------- 최애 상징색 선택기 ---------------- */
  let favPicker = null;

  function paintFavMark(id) {
    const btn = $("#favBtn");
    const m = id ? MEMBERS.find((x) => x.id === id) : null;
    if (btn) {
      btn.classList.toggle("is-on", !!m);
      btn.setAttribute("aria-label", m ? "최애 상징색 — " + m.name : "최애 상징색 테마");
      btn.title = "최애 상징색 테마";
      btn.style.setProperty("--fav-dot", m ? m.color : "var(--text-3)");
    }
    if (!favPicker) return;
    $$("[data-fav]", favPicker).forEach((b) => {
      const on = b.getAttribute("data-fav") === id && !!id;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  (function buildFavPicker() {
    const actions = $(".nav__actions");
    if (!actions) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "favBtn";
    btn.className = "icon-btn fav-btn";
    btn.setAttribute("aria-label", "최애 상징색 테마");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.title = "최애 상징색 테마";
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="8.5"/>' +
        '<circle cx="12" cy="7.6" r="1.5" fill="currentColor" stroke="none"/>' +
        '<circle cx="8.1" cy="13.4" r="1.5" fill="currentColor" stroke="none"/>' +
        '<circle cx="15.9" cy="13.4" r="1.5" fill="currentColor" stroke="none"/>' +
      '</svg><span class="fav-btn__dot" aria-hidden="true"></span>';
    actions.insertBefore(btn, themeBtn || $(".nav__menu"));

    const pop = document.createElement("div");
    pop.className = "fav-pop";
    pop.id = "favPop";
    pop.hidden = true;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "최애 상징색 테마");
    pop.innerHTML =
      '<p class="fav-pop__title">최애 상징색</p>' +
      '<p class="fav-pop__sub">스텔 노트와 같은 값이에요. 여기서 골라도 두 사이트가 같이 바뀌어요.</p>' +
      '<p class="fav-pop__label">테마 색</p>' +
      '<div class="fav-pop__grid"></div>' +
      '<button class="fav-pop__reset" type="button" data-fav="">기본 색으로 되돌리기</button>';
    document.body.appendChild(pop);

    $(".fav-pop__grid", pop).innerHTML = MEMBERS.map((m) =>
      '<button class="favpick" type="button" data-fav="' + m.id + '" aria-pressed="false">' +
        '<span class="favpick__dot" style="--c:' + m.color + '" aria-hidden="true"></span>' +
        '<span class="favpick__name">' + m.name + "</span>" +
      "</button>"
    ).join("");
    favPicker = pop;

    function open(show) {
      pop.hidden = !show;
      btn.setAttribute("aria-expanded", String(show));
      btn.classList.toggle("is-open", show);
      if (show) paintFavMark((readFav() || {}).id || null);
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      open(pop.hidden);
    });
    pop.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-fav]");
      if (!pick) return;
      const id = pick.getAttribute("data-fav");
      writeFav(id ? favEntry(id) : null);
      applyFavPalette();
      if (!id) paintFavMark(null);
    });
    document.addEventListener("click", (e) => {
      if (pop.hidden) return;
      if (pop.contains(e.target) || btn.contains(e.target)) return;
      open(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !pop.hidden) { open(false); btn.focus(); }
    });

    paintFavMark((readFav() || {}).id || null);
  })();

  /* ---------------- 별 배경 ---------------- */
  function buildStars() {
    const w = window.innerWidth, h = window.innerHeight;
    const count = Math.min(190, Math.round((w * h) / 12000));
    skyStars = [];
    for (let i = 0; i < count; i++) {
      skyStars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.35 + 0.35,
        a: Math.random() * 0.6 + 0.25,
        t: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.5 + 0.2,
        vx: (Math.random() - 0.5) * 0.05,
        vy: Math.random() * 0.05 + 0.01
      });
    }
  }

  function sizeSky() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    skyCtx = canvas.getContext("2d");
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
    paintSky(0);
  }

  function paintSky(now) {
    if (!skyCtx) return;
    const light = root.getAttribute("data-theme") === "light";
    const w = window.innerWidth, h = window.innerHeight;
    skyCtx.clearRect(0, 0, w, h);
    skyCtx.fillStyle = light ? "rgba(40,48,110,.55)" : "rgba(233,239,255,.9)";
    for (let i = 0; i < skyStars.length; i++) {
      const s = skyStars[i];
      const tw = calm ? 1 : 0.65 + 0.35 * Math.sin(now / 1000 * s.sp + s.t);
      skyCtx.globalAlpha = Math.min(1, s.a * tw);
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;

    if (skyWish) {
      const k = (now - skyWish.start) / 1100;
      if (k >= 1) {
        skyWish = null;
      } else {
        const x = skyWish.x + skyWish.dx * k;
        const y = skyWish.y + skyWish.dy * k;
        const g = skyCtx.createLinearGradient(x, y, x - skyWish.dx * 0.12, y - skyWish.dy * 0.12);
        g.addColorStop(0, light ? "rgba(90,70,180,.9)" : "rgba(255,255,255,.95)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        skyCtx.strokeStyle = g;
        skyCtx.lineWidth = 1.4;
        skyCtx.beginPath();
        skyCtx.moveTo(x, y);
        skyCtx.lineTo(x - skyWish.dx * 0.12, y - skyWish.dy * 0.12);
        skyCtx.stroke();
      }
    } else if (!calm && Math.random() < 0.0022) {
      skyWish = {
        x: Math.random() * w * 0.7 + w * 0.15,
        y: Math.random() * h * 0.4,
        dx: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 160),
        dy: 90 + Math.random() * 90,
        start: now
      };
    }
  }

  function repaintSky() {
    if (!skyCtx) return;
    if (!calm) return;
    paintSky(performance.now());
  }

  function tickSky(now) {
    paintSky(now);
    skyRaf = window.requestAnimationFrame(tickSky);
  }

  if (canvas) {
    sizeSky();
    window.addEventListener("resize", () => {
      window.clearTimeout(sizeSky._t);
      sizeSky._t = window.setTimeout(sizeSky, 160);
    });
    if (calm) paintSky(0);
    else skyRaf = window.requestAnimationFrame(tickSky);
    document.addEventListener("visibilitychange", () => {
      if (calm) return;
      if (document.hidden) {
        window.cancelAnimationFrame(skyRaf);
        skyRaf = 0;
      } else if (!skyRaf) {
        skyRaf = window.requestAnimationFrame(tickSky);
      }
    });
  }

  /* ---------------- 내비게이션 ---------------- */
  const nav = $("#nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $("#menuBtn");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    $$(".nav__links a", nav).forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------------- 등장 애니메이션 ---------------- */
  const reveals = $$(".reveal");
  if (calm || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------------- 캘린더 주소 복사 ---------------- */
  const toast = $("#toast");
  let toastTimer = 0;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-on"), 2000);
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }
  $$(".feed__copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ok = await copyText(btn.getAttribute("data-copy") || "");
      if (!ok) { say("주소를 직접 복사해 주세요"); return; }
      const label = btn.textContent;
      btn.classList.add("is-done");
      btn.textContent = "복사됨";
      say("캘린더 주소를 복사했어요");
      window.setTimeout(() => {
        btn.classList.remove("is-done");
        btn.textContent = label;
      }, 1800);
    });
  });
})();
