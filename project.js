// 作品頁專用：依網址的 ?p=slug 找到作品並填入版型。
const slug = new URLSearchParams(location.search).get("p");
const n = C.work.findIndex((w) => w.slug === slug);
const w = C.work[n];

if (!w) {
  document.title = `Project not found | ${C.name}`;
  $("#project-head").innerHTML = `<h1>Project not found</h1><p class="lead">This link may be out of date. <a href="index.html#work">See all projects</a></p>`;
} else {
  document.title = `${w.title} | ${C.name}`;
  $('meta[name="description"]').content = w.text;
  const facts = [["Type", w.type], ["Year", w.year], ["Role", w.role], ["Team", w.team], ["Keywords", w.keywords]].filter(([, v]) => v);
  $("#project-head").innerHTML = `<h1>${w.title}</h1><p class="lead">${w.text}</p>
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <div class="links">${(w.links || []).map((l) => link(l.label, l.url)).join("")}</div>`;

  // 段落有寫 image 才會出現圖片；寫了但留空會先顯示預留圖
  const section = (s, i) => `<section class="split"><h2>${s.heading}</h2><div>
    <div class="prose">${s.text.map((p) => `<p>${p}</p>`).join("")}</div>
    ${"image" in s ? `<figure>${shot(s.image, s.caption || "", n + i)}${s.caption ? `<figcaption class="meta">${s.caption}</figcaption>` : ""}</figure>` : ""}
  </div></section>`;
  // 照片區：最多 5 張。還沒填的格子只在本機顯示預留圖；一張都沒有時改用首頁縮圖
  let photos = (w.photos || []).slice(0, 5);
  if (!DRAFT) photos = photos.filter(Boolean);
  if (!photos.length) photos = [w.image];
  const gallery = photos.map((p, i) => shot(p, `${w.title}, photo ${i + 1}`, n + i)).join("");
  $("#project").innerHTML = `<div class="gallery" data-count="${photos.length}">${gallery}</div>${(w.sections || []).map(section).join("")}`;
}
