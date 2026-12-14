// 首頁和作品頁共用的部分。一般修改文字不需要動這個檔案。
const $ = (s) => document.querySelector(s);
const C = CONTENT;
// 在自己電腦上預覽時，會標出還沒填的地方；公開的網站會自動隱藏
const DRAFT = ["localhost", "127.0.0.1", ""].includes(location.hostname);
const link = (label, url) => url ? `<a href="${url}">${label}</a>` : !DRAFT ? "" : `<span class="todo" title="Link not added yet">${label}</span>`;
const title = (label, url) => url ? `<a href="${url}">${label}</a>` : label;
// 有圖示就顯示圖示，游標移上去會顯示名稱（data-tip）；還沒填 url 的會變暗
function iconLink({ label, url }) {
  if (!ICONS[label]) return link(label, url);
  const svg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICONS[label]}"/></svg>`;
  return url ? `<a class="icon" href="${url}" aria-label="${label}" data-tip="${label}">${svg}</a>`
    : !DRAFT ? "" : `<span class="icon empty" role="img" aria-label="${label}, link not added yet" data-tip="${label}">${svg}</span>`;
}

document.title = C.name;
document.querySelectorAll("[data-text]").forEach((el) => { el.textContent = C[el.dataset.text]; });
// 頁尾不放 CV；連結和 credit 都沒有時，公開版不顯示頁尾
document.querySelectorAll("[data-links]").forEach((el) => {
  const links = el.dataset.links === "footer" ? C.links.filter((l) => l.label !== "CV") : C.links;
  el.innerHTML = links.map(iconLink).join("");
  if (!el.innerHTML) (C.credit ? el : el.closest("footer") || el).remove();
});
// 外部連結和 PDF 一律開新分頁；Email、選單、作品頁留在原分頁
addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="http"], a[href$=".pdf"]').forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
});
// 作品還沒有圖片時，用同一套線條畫出預留圖
function placeholder(i) {
  const [fx, fy] = [[480, 90], [120, 320], [330, 200]][i % 3];
  let s = "";
  for (let x = 20; x < 640; x += 30) for (let y = 20; y < 400; y += 30) {
    const a = Math.atan2(fy - y, fx - x) + (i % 3 === 1 ? Math.PI / 2 : 0);
    const dx = Math.cos(a) * 9, dy = Math.sin(a) * 9;
    s += `M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
  }
  return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${s}"/></svg>`;
}
const shot = (image, alt, i) => `<div class="shot">${image ? `<img src="${image}" alt="${alt}">` : placeholder(i)}</div>`;
const projectUrl = (w) => `project.html?p=${encodeURIComponent(w.slug)}`;

// 沒有內容的區塊連同選單一起隱藏
const hide = (id) => { $("#" + id)?.remove(); $(`.nav-links a[href$="#${id}"]`)?.remove(); };
for (const id of ["work", "publications", "education", "experience", "awards"]) if (!C[id].length) hide(id);
// 選單的 Background 包含學歷、工作經歷和獎項，都空才隱藏
if (!C.education.length && !C.experience.length && !C.awards.length) hide("background");
