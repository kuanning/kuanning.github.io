// 首頁專用：填入各區塊內容，以及線條動畫。
$("#photo").innerHTML = C.photo ? `<img src="${C.photo}" alt="${C.name}">` : "Your photo";
if (!C.photo && !DRAFT) $("#photo").remove();
if (!C.news.length) $("#news-col").remove();
$("#about-text").innerHTML = C.about.map((p) => `<p>${p}</p>`).join("");
if (C.news.length) $("#news").innerHTML = C.news.map((n) => `<div><dt>${n.date}</dt><dd>${n.text}</dd></div>`).join("");

// 卡片平常顯示 image，選到時（游標移上或鍵盤聚焦）換成 hoverImage。
// 只放了 image 就不換圖；兩張都沒放時顯示提示文字。
const hoverLayer = (w) => w.hoverImage ? `<div class="thumb"><img src="${w.hoverImage}" alt=""></div>`
  : w.image || !DRAFT ? "" : `<div class="thumb">Hover image not added yet</div>`;
if (C.work.length) $("#work-list").innerHTML = C.work.map((w, i) => `<article>
  <div class="shot">${w.image ? `<img src="${w.image}" alt="">` : placeholder(i)}${hoverLayer(w)}</div>
  <div class="body"><h3><a href="${projectUrl(w)}">${w.title}</a></h3><p class="meta">${w.type}, ${w.year}</p><p>${w.text}</p></div></article>`).join("");
// DOI 可以填編號或完整網址；寫了但留空會顯示虛線，沒寫就不顯示
// PDF 貼網址；留空時只在本機顯示虛線提醒
function doiLink(doi, pdf) {
  const id = (doi || "").trim().replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/i, "");
  const items = [];
  if (doi !== undefined && (id || DRAFT)) items.push(id ? `<a href="https://doi.org/${encodeURI(id)}" aria-label="DOI ${id}">DOI</a>` : link("DOI", ""));
  if (pdf !== undefined && (pdf.trim() || DRAFT)) items.push(link("PDF", pdf.trim()));
  return items.length ? `<p class="doi">${items.join("")}</p>` : "";
}
// 作者欄裡自己的名字（content.js 的 authorName）加粗體和底線
// 每個名字包起來，換行時不會從名字中間（例如 Ping-Hsuan）斷開
const markMe = (authors) => {
  const names = authors.split(/,\s*/).map((n) => `<span class="name">${n}</span>`).join(", ");
  return C.authorName ? names.replaceAll(C.authorName, `<strong class="me">${C.authorName}</strong>`) : names;
};
// 時間下面的標籤：conf（研討會）和 type（Demo、Poster…）
const tag = (text) => text ? `<span class="conf">${text}</span>` : "";
// 依年月由新到舊排序；同年同月維持 content.js 裡的順序
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const pubTime = (p) => Number(p.year) * 12 + MONTHS.indexOf((p.month || "").slice(0, 3).toLowerCase());
// 每篇論文的錨點，用標題冒號前的名稱，例如 DeskMate → #pub-deskmate
const pubId = (name) => "pub-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const shortName = (p) => p.title.split(":")[0].trim();
if (C.publications.length) $("#pub-list").innerHTML = [...C.publications].sort((a, b) => pubTime(b) - pubTime(a)).map((p) => `<li id="${pubId(shortName(p))}"><div class="when-where"><span class="meta">${p.month ? p.month + " " : ""}${p.year}</span>${tag(p.conf)}${tag(p.type)}</div><div><h3>${title(p.title, p.url)}</h3><p>${markMe(p.authors)}</p><p class="meta">${p.venue}</p>${p.award ? `<p class="award">${TROPHY}<span>${p.award}</span></p>` : ""}${doiLink(p.doi, p.pdf)}</div></li>`).join("");
const timeline = (list) => list.map((b) => `<li><p class="meta when">${b.time}${b.location ? `<span class="location">${PIN}${b.location}</span>` : ""}</p><h3>${b.title}</h3><p>${b.place}</p><p class="meta">${b.text}</p></li>`).join("");
if (C.education.length) $("#edu-list").innerHTML = timeline(C.education);
if (C.experience.length) $("#exp-list").innerHTML = timeline(C.experience);
// 得獎作品名稱和論文標題冒號前的名稱相同時，自動連到下面那篇論文
const workLink = (work) => work && C.publications.some((p) => shortName(p) === work) ? `<a href="#${pubId(work)}">${work}</a>` : work;
if (C.awards.length) $("#award-list").innerHTML = C.awards.map((a) => `<li><span class="meta">${a.time}</span><div><p class="award">${a.title}</p><p class="meta">${[workLink(a.work), a.org].filter(Boolean).join(", ")}</p></div></li>`).join("");


// 從作品頁的選單回到首頁時，等內容填完、頁面載入後再直接跳到該區
if (location.hash.length > 1) addEventListener("load", () => {
  document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
});

// 首頁互動圖：每一條線都會轉向游標
const cv = $("#field"), g = cv.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const css = getComputedStyle(document.documentElement);
const bright = css.getPropertyValue("--accent").trim(), dim = css.getPropertyValue("--stroke").trim();
let W, H, target = null, p = null, visible = true;
function size() {
  const d = devicePixelRatio || 1;
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  p = { x: W * .62, y: H * .4 };
  draw();
}
function draw() {
  g.clearRect(0, 0, W, H);
  g.lineCap = "round"; g.lineWidth = 2.5;
  const n = Math.round(W / 28), m = Math.round(H / 28), sx = W / n, sy = H / m;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const x = (i + .5) * sx, y = (j + .5) * sy, dx = p.x - x, dy = p.y - y;
    const near = Math.exp(-(dx * dx + dy * dy) / 16000), a = Math.atan2(dy, dx), r = 4 + near * 7;
    g.strokeStyle = near > .3 ? bright : dim;
    g.beginPath();
    g.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
    g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    g.stroke();
  }
}
function tick(t) {
  if (visible) {
    const to = target || { x: W * (.5 + .3 * Math.cos(t / 2600)), y: H * (.5 + .28 * Math.sin(t / 1900)) };
    p.x += (to.x - p.x) * .08; p.y += (to.y - p.y) * .08;
    draw();
  }
  requestAnimationFrame(tick);
}
size();
addEventListener("resize", size);
if (!still) {
  $(".hero").addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); target = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  $(".hero").addEventListener("pointerleave", () => { target = null; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
  requestAnimationFrame(tick);
}
