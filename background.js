// 白色背景的互動效果。用哪一種，由載入這個檔案的那一行決定：
//   data-effect="lines"  線條顯影：游標附近浮現線條，並轉向游標（首頁）
//   data-effect="grid"   彈性網格：整片格線，游標經過時被撐開（作品頁，黑底和白底都有）
// 想關掉效果，把 HTML 裡載入 background.js 的那一行刪掉即可。
// 手機沒有游標、或系統設定「減少動態效果」時：線條不出現，網格維持靜止。
(() => {
  const effect = document.currentScript.dataset.effect;
  const LINES = { gap: 28, reach: 190, darkness: 0.75 };  // 間距、影響範圍、最深的深淺（0 到 1）
  const GRID = { gap: 44, reach: 130, darkness: 0.12, onBlack: 0.2, push: 30 };  // onBlack 是黑底上格線的亮度，push 是格線被撐開的距離

  const TEXT = { from: 110, full: 15, left: 0.2 };  // 離文字多近開始變弱、多近時最弱（像素）、最弱時剩多少（0 到 1）

  const interactive = matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (effect === "lines" && !interactive) return;

  const canvas = document.createElement("canvas");
  canvas.className = "bg-field";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.documentElement);
  const color = css.getPropertyValue("--ink").trim(), light = css.getPropertyValue("--on-deep").trim();
  const accent = css.getPropertyValue("--accent").trim();   // 首頁線條用強調色
  const dark = document.querySelector(".see-through");   // 作品頁上方的黑色區域
  const at = { x: 0, y: 0 }, to = { x: 0, y: 0 };
  let width, height, strength = 0, inside = false, overLink = false, running = false;

  // 記下每一行文字在頁面上的位置，用來判斷游標離文字多近
  let lines = [];
  function measure() {
    lines = [];
    const range = document.createRange();
    for (const part of document.querySelectorAll("header, main")) {
      const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        if (!walk.currentNode.data.trim()) continue;
        range.selectNodeContents(walk.currentNode);
        for (const r of range.getClientRects()) lines.push([r.left + scrollX, r.top + scrollY, r.right + scrollX, r.bottom + scrollY]);
      }
    }
  }
  // 離文字遠時是 1，越靠近越小，最小是 TEXT.left
  function quiet() {
    if (overLink) return TEXT.left;
    const x = to.x + scrollX, y = to.y + scrollY;
    let d = Infinity;
    for (const [l, t, r, b] of lines) d = Math.min(d, Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - y, 0, y - b)));
    const far = Math.min(1, Math.max(0, (d - TEXT.full) / (TEXT.from - TEXT.full)));
    return TEXT.left + (1 - TEXT.left) * far;
  }

  function drawLines() {
    const { gap, reach, darkness } = LINES;
    ctx.lineWidth = 2; ctx.strokeStyle = accent;
    const x0 = Math.floor((at.x - reach) / gap) * gap + gap / 2;
    const y0 = Math.floor((at.y - reach) / gap) * gap + gap / 2 - scrollY % gap;
    for (let x = x0; x < at.x + reach; x += gap) for (let y = y0; y < at.y + reach + gap; y += gap) {
      const dx = at.x - x, dy = at.y - y, near = Math.max(0, 1 - Math.hypot(dx, dy) / reach) ** 1.5;
      if (!near) continue;
      const a = Math.atan2(dy, dx), r = 3 + near * 6;
      ctx.globalAlpha = near * darkness * strength;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.stroke();
    }
  }
  function drawGrid() {
    const { gap, reach, darkness, onBlack, push } = GRID, STEP = 8;
    ctx.lineWidth = 1;
    const point = (x, y, first) => {
      // 正中央不動、往外漸漸撐開再收回，格線才會平滑沒有尖角
      const dx = (x - at.x) / reach, dy = (y - at.y) / reach;
      const s = 2.33 * push * strength * Math.exp(-(dx * dx + dy * dy));
      grid[first ? "moveTo" : "lineTo"](x + dx * s, y + dy * s);
    };
    // 左右對稱：格線從畫面中央往兩側排
    const left = Math.round((width / 2) % gap - gap) + .5, top = Math.round(-(scrollY % gap) - gap) + .5;
    const grid = new Path2D();
    for (let x = left; x <= width + gap; x += gap) for (let y = -STEP; y <= height + STEP; y += STEP) point(x, y, y === -STEP);
    for (let y = top; y <= height + gap; y += gap) for (let x = -STEP; x <= width + STEP; x += STEP) point(x, y, x === -STEP);
    // 同一片網格：黑底的部分畫白線，白底的部分畫黑線
    const edge = dark ? dark.getBoundingClientRect().bottom : 0;
    const paint = (from, to, stroke, alpha) => {
      if (to <= from) return;
      ctx.save(); ctx.beginPath(); ctx.rect(0, from, width, to - from); ctx.clip();
      ctx.strokeStyle = stroke; ctx.globalAlpha = alpha; ctx.stroke(grid); ctx.restore();
    };
    paint(0, Math.min(edge, height), light, onBlack);
    paint(Math.max(edge, 0), height, color, darkness);
  }
  const draw = effect === "grid" ? drawGrid : drawLines;

  function frame() {
    const goal = inside ? quiet() : 0;
    at.x += (to.x - at.x) * .14; at.y += (to.y - at.y) * .14;
    strength += (goal - strength) * .1;
    // 靜止後停止重畫，省電
    const moving = Math.hypot(to.x - at.x, to.y - at.y) > .3 || Math.abs(goal - strength) > .01;
    if (!moving) strength = goal;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = color; ctx.lineCap = "round";
    draw();   // 兩種效果都跟著頁面捲動，不會黏在螢幕上
    if (moving) requestAnimationFrame(frame); else running = false;
  }
  function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
  function resize() {
    const d = devicePixelRatio || 1;
    width = document.documentElement.clientWidth; height = innerHeight;
    canvas.width = width * d; canvas.height = height * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    start();
  }

  if (interactive) {
    addEventListener("pointermove", (e) => {
      to.x = e.clientX; to.y = e.clientY;
      if (strength < .02) { at.x = to.x; at.y = to.y; }
      inside = true; overLink = !!e.target.closest?.("a"); start();
    });
    document.documentElement.addEventListener("pointerleave", () => { inside = false; start(); });
  }
  if (interactive) new ResizeObserver(() => { measure(); start(); }).observe(document.body);   // 版面改變時重新量文字位置
  if (interactive) document.fonts.ready.then(measure);
  addEventListener("scroll", start, { passive: true });
  addEventListener("resize", resize);
  if (dark) new ResizeObserver(start).observe(dark);   // 字體載入後高度會變，重畫一次
  resize();
})();
